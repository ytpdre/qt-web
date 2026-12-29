#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""QQ堂怀念版离线镜像补漏脚本（在 GitHub Actions 中运行）

用途：
1. 合并 tools/missing*.txt 清单（含 tools/discover_assets.py 动态发现的房间页资源），
   从源站 qqt.95hyc.cn 抓取镜像缺失的资源；
2. 对新增 HTML 做离线化：绝对站内链接改为相对路径、移除 51.la 统计脚本；
3. 修正深层目录 HTML 中丢失层级的根相对引用（如 subpage/ 下引用 bgm/xxx.mp3）；
4. 输出抓取统计与失败清单 tools/fetch_fail.txt，供 workflow 汇总。
"""
import glob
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
TOOLS = os.path.dirname(os.path.abspath(__file__))
WORKERS = int(os.environ.get("QTW_WORKERS", "16"))
UA = {"User-Agent": "Mozilla/5.0 (compatible; qt-web-mirror/1.0)"}
CTX = ssl.create_default_context()
CTX.check_hostname = False
CTX.verify_mode = ssl.CERT_NONE
TEXT_EXT = (".html", ".htm", ".shtml", ".css", ".js", ".json", ".txt", ".xml")


def load_list():
    """合并 tools/missing*.txt，去重保序"""
    seen = set()
    out = []
    for fn in sorted(glob.glob(os.path.join(TOOLS, "missing*.txt"))):
        if os.path.basename(fn) == "fetch_fail.txt":
            continue
        with open(fn, encoding="utf-8-sig", errors="ignore") as f:
            for ln in f:
                p = ln.strip().lstrip("/")
                if not p or p.startswith("#") or p in seen:
                    continue
                seen.add(p)
                out.append(p)
        print("清单 %s: %d 行" % (os.path.basename(fn), len(seen) if not out else len(out)))
    return out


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
            last = "HTTP %s" % e.code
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
            return '%s="%s%s"' % (m.group(1), "../" * depth, "/".join(parts[n:]))
        return m.group(0)

    text = re.sub(r'(src|href)="((?:\.\./)+[^"]+)"', trim, text)

    def fold_js(ref):
        parts = ref.split("/")
        n = 0
        while n < len(parts) and parts[n] == "..":
            n += 1
        return "../" * depth + "/".join(parts[n:]) if n > depth else ref

    text = re.sub(r"'((?:\.\./)+[^']+)'", lambda m: "'" + fold_js(m.group(1)) + "'", text)

    def repl(m):
        attr, ref = m.group(1), m.group(2)
        if ref.startswith(("http", "//", "data:", "#", "javascript:", "mailto:", "../", "./")):
            return m.group(0)
        head = ref.split("/")[0]
        if path.startswith("subpage/") and ref.startswith("subpage/"):
            return '%s="%s"' % (attr, ref[len("subpage/"):])
        if head in roots and "/" in ref:
            return '%s="%s%s"' % (attr, "../" * depth, ref)
        return m.group(0)

    return re.sub(r'(src|href)="([^"]+)"', repl, text)


def normalize_existing(subdir="subpage"):
    """对仓库中已存在的子目录 HTML 重做离线化与层级修正（幂等）。"""
    fixed = 0
    base = os.path.join(REPO, subdir)
    if not os.path.isdir(base):
        return
    for dirpath, _, files in os.walk(base):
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
                print("已修正路径/离线化: %s" % rel)
    print("存量 HTML 修正 %d 个" % fixed)


def process(path, body):
    dest = os.path.join(REPO, path)
    os.makedirs(os.path.dirname(dest) or REPO, exist_ok=True)
    if path.lower().endswith(TEXT_EXT):
        try:
            text = body.decode("utf-8")
        except UnicodeDecodeError:
            text = body.decode("gb18030", "ignore")
        if path.lower().endswith((".html", ".htm", ".shtml")):
            text = fix_relative(path, offline_html(path, text))
        with open(dest, "w", encoding="utf-8", newline="") as f:
            f.write(text)
    else:
        with open(dest, "wb") as f:
            f.write(body)
    return path


def main():
    paths = load_list()
    todo = [p for p in paths if not os.path.exists(os.path.join(REPO, p))]
    print("清单合计 %d 项，本地已存在 %d 项，待抓取 %d 项" % (len(paths), len(paths) - len(todo), len(todo)))
    normalize_existing("subpage")
    if not todo:
        print("nothing to fetch")
        return 0

    ok, fail = [], []
    with ThreadPoolExecutor(max_workers=WORKERS) as ex:
        futs = {
            ex.submit(fetch, BASE + urllib.parse.quote(p, safe="/?=&%:+")): p for p in todo
        }
        for i, fut in enumerate(as_completed(futs), 1):
            p = futs[fut]
            try:
                st, body, ct = fut.result()
            except Exception as e:  # noqa: BLE001
                fail.append((p, "future: %s" % e))
                continue
            if st == 200 and body:
                try:
                    process(p, body)
                    ok.append((p, len(body)))
                except Exception as e:  # noqa: BLE001
                    fail.append((p, "write: %s" % e))
            else:
                fail.append((p, "status=%s %s" % (st, ct)))
            if i % 100 == 0:
                print("进度 %d/%d 成功 %d 失败 %d" % (i, len(todo), len(ok), len(fail)))

    total = sum(n for _, n in ok)
    print("\n完成：成功 %d 个 / %d 字节，失败 %d 个" % (len(ok), total, len(fail)))
    if fail:
        report = os.path.join(TOOLS, "fetch_fail.txt")
        with open(report, "w", encoding="utf-8") as f:
            for p, why in sorted(fail):
                f.write("%s\t%s\n" % (p, why))
        print("失败清单已写入 %s" % report)
        for p, why in sorted(fail)[:20]:
            print("  x %s (%s)" % (p, why))
    return 0


if __name__ == "__main__":
    sys.exit(main())