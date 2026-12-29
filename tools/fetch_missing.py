#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""QQ堂怀念版离线镜像补漏脚本（在 GitHub Actions 中运行）

用途：
1. 按 tools/missing.txt 清单从源站 qqt.95hyc.cn 抓取镜像缺失的资源；
2. 对新增 HTML 做离线化：绝对站内链接改为相对路径、移除 51.la 统计脚本；
3. 修正深层目录 HTML 中丢失层级的根相对引用（如 subpage/ 下引用 bgm/xxx.mp3）；
4. 输出抓取统计与失败清单，供 workflow 汇总。
"""
import os
import re
import ssl
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

BASE = "https://qqt.95hyc.cn/"
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
LIST_FILE = os.path.join(os.path.dirname(__file__), "missing.txt")
UA = {"User-Agent": "Mozilla/5.0 (compatible; qt-web-mirror/1.0)"}
CTX = ssl.create_default_context()
CTX.check_hostname = False
CTX.verify_mode = ssl.CERT_NONE
TEXT_EXT = (".html", ".htm", ".shtml", ".css", ".js", ".json", ".txt", ".xml")


def fetch(url, retry=3):
    last = None
    for i in range(retry):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=40, context=CTX) as r:
                return r.status, r.read(), r.headers.get("Content-Type", "")
        except urllib.error.HTTPError as e:
            if e.code in (403, 404, 410):
                return e.code, b"", ""
            last = f"HTTP {e.code}"
        except Exception as e:  # noqa: BLE001
            last = str(e)[:80]
        time.sleep(1.5 * (i + 1))
    return 0, b"", last or ""


def offline_html(path, text):
    depth = path.count("/")

    def repl(m):
        return "../" * depth + m.group(1)

    text = re.sub(r"https?://qqt\.95hyc\.cn/([^\"'\s>)]+)", repl, text)
    text = re.sub(r"https?://qqt\.95hyc\.cn/*(?=[\"'\s>])", "./", text)
    # 移除 51.la 统计
    text = re.sub(r"<script[^>]*sdk\.51\.la[^>]*>\s*</script>", "", text)
    text = re.sub(r"<script[^>]*id=[\"']LA_COLLECT[\"'][^>]*>\s*</script>", "", text)
    text = re.sub(r"<script(?![^>]*\bsrc=)[^>]*>[^<]*LA\.init\([^<]*</script>", "", text)
    return text


def fix_relative(path, text):
    """深层目录 HTML 中，站点根相对的引用补上 ../ 层级。"""
    depth = path.count("/")
    if depth == 0:
        return text
    # 历史版本曾把 subpage/ 内同目录链接写成 ../selSect/、../subpage/，此处幂等纠正
    if path.startswith("subpage/"):
        text = text.replace('"../selSect/', '"selSect/').replace('"../subpage/', '"')
        text = text.replace('"subpage/', '"')
    roots = {d for d in os.listdir(REPO) if os.path.isdir(os.path.join(REPO, d))}

    def trim(m):
        """源站根 == 仓库根，线上多一段仓库名，越界 ../ 需折叠回合法层级。"""
        ref = m.group(2)
        parts = ref.split("/")
        n = 0
        while n < len(parts) and parts[n] == "..":
            n += 1
        if n > depth:
            return f'{m.group(1)}="{"../" * depth}{"/".join(parts[n:])}"'
        return m.group(0)

    text = re.sub(r'(src|href)="((?:\.\./)+[^"]+)"', trim, text)

    def fold_js(ref):
        parts = ref.split("/")
        n = 0
        while n < len(parts) and parts[n] == "..":
            n += 1
        return "../" * depth + "/".join(parts[n:]) if n > depth else ref

    def repl_single(m):
        return "'" + fold_js(m.group(1)) + "'"

    text = re.sub(r"'((?:\.\./)+[^']+)'", repl_single, text)

    def repl(m):
        attr, ref = m.group(1), m.group(2)
        if ref.startswith(("http", "//", "data:", "#", "javascript:", "mailto:", "../", "./")):
            return m.group(0)
        head = ref.split("/")[0]
        # subpage/ 下页面误带 subpage/ 前缀（源站为站点根绝对链接被降级后所致）
        if path.startswith("subpage/") and ref.startswith("subpage/"):
            fixed = ref[len("subpage/"):]
            return f'{attr}="{fixed}"'
        if head in roots and "/" in ref:
            return f'{attr}="{"../" * depth}{ref}"'
        return m.group(0)

    return re.sub(r'(src|href)="([^"]+)"', repl, text)


def normalize_existing(subdir="subpage"):
    """对仓库中已存在的子目录 HTML 重做离线化与层级修正（幂等）。"""
    fixed = 0
    for dirpath, _, files in os.walk(os.path.join(REPO, subdir)):
        for fn in files:
            if not fn.lower().endswith((".html", ".htm")):
                continue
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, REPO).replace(os.sep, "/")
            with open(full, encoding="utf-8", errors="ignore") as f:
                src = f.read()
            out = fix_relative(rel, offline_html(rel, src))
            if out != src:
                with open(full, "w", encoding="utf-8", newline="") as f:
                    f.write(out)
                fixed += 1
                print(f"已修正路径/离线化: {rel}")
    print(f"存量 HTML 修正 {fixed} 个")


def process(path, status, body, ctype):
    dest = os.path.join(REPO, path)
    os.makedirs(os.path.dirname(dest) or REPO, exist_ok=True)
    if path.lower().endswith(TEXT_EXT):
        try:
            text = body.decode("utf-8")
        except UnicodeDecodeError:
            text = body.decode("gb18030", "ignore")
        if path.lower().endswith((".html", ".htm", ".shtml")):
            text = offline_html(path, text)
            text = fix_relative(path, text)
        with open(dest, "w", encoding="utf-8", newline="") as f:
            f.write(text)
    else:
        with open(dest, "wb") as f:
            f.write(body)
    return path


def main():
    with open(LIST_FILE, encoding="utf-8") as f:
        paths = [ln.strip() for ln in f if ln.strip()]
    todo = [p for p in paths if not os.path.exists(os.path.join(REPO, p))]
    print(f"清单 {len(paths)} 项，本地已存在 {len(paths) - len(todo)} 项，待抓取 {len(todo)} 项")
    normalize_existing("subpage")
    if not todo:
        print("nothing to fetch")
        return 0

    ok, fail = [], []
    with ThreadPoolExecutor(max_workers=8) as ex:
        futs = {
            ex.submit(fetch, BASE + urllib.parse.quote(p, safe="/?=&%:+")): p for p in todo
        }
        for i, fut in enumerate(as_completed(futs), 1):
            p = futs[fut]
            st, body, ct = fut.result()
            if st == 200 and body:
                try:
                    process(p, st, body, ct)
                    ok.append((p, len(body)))
                except Exception as e:  # noqa: BLE001
                    fail.append((p, f"write: {e}"))
            else:
                fail.append((p, f"status={st} {ct}"))
            if i % 50 == 0:
                print(f"进度 {i}/{len(todo)} 成功 {len(ok)} 失败 {len(fail)}")

    total = sum(n for _, n in ok)
    print(f"\n完成：成功 {len(ok)} 个 / {total} 字节，失败 {len(fail)} 个")
    if fail:
        report = os.path.join(os.path.dirname(__file__), "fetch_fail.txt")
        with open(report, "w", encoding="utf-8") as f:
            for p, why in sorted(fail):
                f.write(f"{p}\t{why}\n")
        print(f"失败清单已写入 {report}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
