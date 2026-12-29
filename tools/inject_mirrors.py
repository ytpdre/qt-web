#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把多线路加速 shim 注入到全站 HTML（幂等）

对每个 .html/.htm：
- 在 <head> 起始处插入 <script src="<按层级相对路径>cdn/mirror-shim.js" data-qtw="mirror-shim"></script>
- 已注入过的文件跳过
- 若页面没有 <head>，在 <html> 或文件开头补一段最小 head

由 .github/workflows/deploy.yml 在补漏之后调用。
"""
import os
import re
import sys

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
MARK = 'data-qtw="mirror-shim"'
TAG_TMPL = '<script src="%scdn/mirror-shim.js" %s></script>' % ("{rel}", MARK)


def snippet(path):
    depth = path.count("/")
    return TAG_TMPL.format(rel="../" * depth)


def inject(path, text):
    if MARK in text:
        return None
    tag = snippet(path)
    m = re.search(r"<head[^>]*>", text, re.I)
    if m:
        return text[: m.end()] + "\n" + tag + text[m.end():]
    m = re.search(r"<html[^>]*>", text, re.I)
    if m:
        return text[: m.end()] + "\n<head>\n" + tag + "\n</head>" + text[m.end():]
    if text.lstrip().lower().startswith("<!doctype"):
        i = text.lower().find(">")
        return text[: i + 1] + "\n<head>\n" + tag + "\n</head>\n" + text[i + 1:]
    return "<head>\n" + tag + "\n</head>\n" + text


def main():
    changed = 0
    total = 0
    for dirpath, dirnames, files in os.walk(REPO):
        dirnames[:] = [d for d in dirnames if d not in (".git", "node_modules", ".github")]
        for fn in files:
            if not fn.lower().endswith((".html", ".htm")):
                continue
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, REPO).replace(os.sep, "/")
            if rel.startswith("cdn/"):
                continue
            total += 1
            with open(full, "rb") as f:
                raw = f.read()
            try:
                text = raw.decode("utf-8")
            except UnicodeDecodeError:
                text = raw.decode("gb18030", "ignore")
            out = inject(rel, text)
            if out is None:
                continue
            with open(full, "w", encoding="utf-8", newline="") as f:
                f.write(out)
            changed += 1
            print("注入 shim: %s" % rel)
    print("HTML 合计 %d，本次注入 %d" % (total, changed))
    return 0


if __name__ == "__main__":
    sys.exit(main())