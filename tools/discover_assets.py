#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从源站页面静态发现资源路径，生成补抓清单 tools/missing_room.txt

不依赖浏览器：解析 HTML 的 src/href、内联 CSS url()、引号内资源路径，
并递归解析被引用到的 .js/.css 文件，把相对路径规范化为站根相对路径。

用法: python3 tools/discover_assets.py
输出: tools/missing_room.txt（每行一个站根相对路径，含查询串的按无查询串记录）
"""
import os
import re
import sys
import time
import urllib.parse
import urllib.request

ORIGIN = os.environ.get("ORIGIN", "http://qqt.95hyc.cn/")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "missing_room.txt")

# 种子页面
SEEDS = [
    "subpage/selSect_to_selRoom.html?QQ=20220420&VER=5.2",
    "subpage/selSect/index.html?QQ=20220420&VER=5.2",
    "subpage/selRoom/index.html?QQ=20220420&VER=5.2&PD=pd3_1",
    "subpage/selRoom/index.html?QQ=20220420&VER=5.2&PD=pd3_2",
    "subpage/room/index.html?QQ=20220420&VER=5.2&PD=pd3_1",
]

EXT = (
    "png|jpg|jpeg|gif|webp|bmp|ico|cur|svg|"
    "js|css|mp3|ogg|wav|m4a|json|swf|swf?|"
    "ttf|woff|woff2|eot|txt|xml|dat|bin|zip|html|htm"
)
EXT_RE = re.compile(r"\.(" + EXT + r")$", re.I)

# HTML 里的属性引用
ATTR_RE = re.compile(r"""(?:src|href|data-src|poster)\s*=\s*["']([^"'>]+)["']""", re.I)
# 引号内整体是一条资源路径
QUOTED_RE = re.compile(r"""["']([^"'<>\s]*\.(?:%s)(?:\?[^"'<>\s]*)?)["']""" % EXT, re.I)
# CSS url()
CSSURL_RE = re.compile(r"""url\(\s*["']?([^"')]+)["']?\s*\)""", re.I)
# 裸路径（js 中拼接的 'ui/3.0/xxx.png' 已被 QUOTED_RE 覆盖）
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) qtw-discover/1.0"}


def norm(base_page, ref):
    """把 ref 规范化为站根相对路径；非法/外链返回 None"""
    if not ref:
        return None
    ref = ref.strip().replace("\\", "/")
    if ref.startswith(("data:", "javascript:", "mailto:", "#", "blob:")):
        return None
    if ref.startswith("//"):
        return None
    low = ref.lower()
    if low.startswith(("http://", "https://")):
        # 只接受同源
        if ORIGIN.rstrip("/") not in ref:
            return None
        ref = urllib.parse.urlsplit(ref).path
        base_page = ""
    # 去掉查询串和锚点
    ref = urllib.parse.urlsplit(ref).path
    if not ref:
        return None
    if base_page:
        full = urllib.parse.urljoin(ORIGIN + base_page.lstrip("/"), ref)
    else:
        full = urllib.parse.urljoin(ORIGIN, ref.lstrip("/"))
    path = urllib.parse.urlsplit(full).path.lstrip("/")
    if not path or path.startswith(".."):
        return None
    return urllib.parse.unquote(path)


def fetch(url, timeout=30):
    req = urllib.request.Request(url, headers=UA)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.read()
    except Exception as e:  # noqa: BLE001
        print("  ! fetch fail %s: %s" % (url, e))
        return None


def main():
    found = set()      # 站根相对路径
    to_parse = []      # (path_with_query,) 需要解析内容的 js/css
    seen_page = set()

    queue = list(SEEDS)
    while queue:
        page = queue.pop(0)
        if page in seen_page:
            continue
        seen_page.add(page)
        url = ORIGIN + page.lstrip("/")
        print("[page] %s" % page)
        raw = fetch(url)
        if raw is None:
            continue
        text = raw.decode("utf-8", "ignore")

        refs = []
        refs += ATTR_RE.findall(text)
        refs += QUOTED_RE.findall(text)
        refs += CSSURL_RE.findall(text)

        page_dir = page.split("?")[0]
        for ref in refs:
            p = norm(page_dir, ref)
            if not p:
                continue
            found.add(p)
            if EXT_RE.search(p) and p.lower().endswith((".js", ".css")) and p not in to_parse:
                to_parse.append(p)

    # 第二轮：解析被引用的 js/css
    for p in to_parse:
        print("[code] %s" % p)
        raw = fetch(ORIGIN + p)
        if raw is None:
            continue
        text = raw.decode("utf-8", "ignore")
        refs = QUOTED_RE.findall(text) + CSSURL_RE.findall(text)
        for ref in refs:
            q = norm(p, ref)
            if q:
                found.add(q)

    # 过滤：站点根导航 HTML 不作为“资源”，但 room 目录 HTML 需要
    lines = sorted(x for x in found if not x.endswith("/"))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        for x in lines:
            f.write(x + "\n")
    print("\n发现资源合计: %d -> %s" % (len(lines), OUT))
    return 0


if __name__ == "__main__":
    sys.exit(main())