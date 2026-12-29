/* QQ堂怀念版 多线路加速 shim
 * 作用：不改动原站页面调用路径，只在浏览器端把“同源的静态资源请求”
 *       按用户选择的线路改写为国内/海外加速源；页面 HTML 与导航仍走原镜像站。
 * 用法：由 tools/inject_mirrors.py 注入到每个 HTML 的 <head>。
 */
(function () {
  'use strict';

  var KEY = 'qtw_line';
  var PROJ = 'ytpdre/qt-web';
  var BRANCH = 'main';

  var LINES = [
    {
      id: 'jsdelivr',
      name: 'jsDelivr 国内加速',
      tag: '国内推荐',
      mime: true,
      prefix: 'https://gcore.jsdelivr.net/gh/' + PROJ + '@' + BRANCH + '/'
    },
    {
      id: 'ghproxy',
      name: 'gh-proxy 海外加速',
      tag: '海外推荐',
      prefix: 'https://gh-proxy.com/https://raw.githubusercontent.com/' + PROJ + '/' + BRANCH + '/'
    },
    {
      id: 'v6proxy',
      name: 'gh-proxy v6 备用',
      tag: '备用',
      prefix: 'https://v6.gh-proxy.com/https://raw.githubusercontent.com/' + PROJ + '/' + BRANCH + '/'
    },
    {
      id: 'direct',
      name: '直连 GitHub Pages',
      tag: '无需代理',
      prefix: ''
    }
  ];

  var MAP = {};
  for (var i = 0; i < LINES.length; i++) MAP[LINES[i].id] = LINES[i];

  var cur = 'jsdelivr';
  try {
    var saved = localStorage.getItem(KEY);
    if (saved && MAP[saved]) cur = saved;
  } catch (e) {}

  /* ---------- 站点根与资源判定 ---------- */
  var selfNode = document.currentScript;
  var selfSrc = selfNode ? selfNode.src : '';
  var cut = selfSrc.indexOf('/cdn/mirror-shim.js');
  var BASE = cut > 0 ? selfSrc.slice(0, cut + 1) : location.origin + '/qt-web/';
  var BASE_PATH = BASE;
  try {
    BASE_PATH = new URL(BASE, location.href).pathname;
  } catch (e) {
    BASE_PATH = '/qt-web/';
  }
  var SELF_FILE = 'cdn/mirror-shim.js';

  var RES_RE = /\.(?:png|jpe?g|gif|webp|bmp|ico|cur|svg|js|css|mp3|ogg|wav|m4a|json|swf|ttf|woff2?|eot|txt|xml|dat|bin)(?:[?#]|$)/i;

  /* 需要正确 MIME 才能执行/生效的资源：gh-proxy 系列对 js/css 返回 text/plain + nosniff，
     浏览器会以 ORB 阻断，故这两类强制改走 jsDelivr */
  var SCRIPT_RE = /\.(?:js|css)(?:[?#]|$)/i;

  function absURL(href) {
    try {
      return new URL(href, document.baseURI || location.href);
    } catch (e) {
      return null;
    }
  }

  /* 把一个同源资源地址映射到当前线路；非资源/非同源/导航一律原样返回 */
  function rewrite(href) {
    if (typeof href !== 'string' || !href) return href;
    if (/^(?:data:|blob:|javascript:|mailto:|tel:|#)/i.test(href)) return href;

    var u = absURL(href);
    if (!u || u.origin !== location.origin) return href;

    var rel, hasPrefix = true;
    if (u.pathname.indexOf(BASE_PATH) === 0) {
      rel = u.pathname.slice(BASE_PATH.length);
    } else {
      /* 页面里写死根路径（如 /ui/3.0/room/x.png），镜像站在子目录下需映射回项目前缀 */
      rel = u.pathname.replace(/^\/+/, '');
      hasPrefix = false;
    }
    if (!rel || rel.charAt(rel.length - 1) === '/') return href;
    if (rel === SELF_FILE) return href;
    if (!RES_RE.test(rel)) return href; /* 无扩展名导航保持直连 */

    if (cur === 'direct') return hasPrefix ? href : BASE_PATH + rel + u.search + u.hash;

    var line = cur;
    if (SCRIPT_RE.test(rel) && MAP[line] && !MAP[line].mime) line = 'jsdelivr';
    return MAP[line].prefix + rel + u.search + u.hash;
  }

  function setAttr(el, name, value) {
    var v = value;
    if (name === 'src' || name === 'href' || name === 'poster' || name === 'data-src' || name === 'srcset') {
      v = name === 'srcset' ? rewriteSrcset(value) : rewrite(value);
    }
    return v;
  }

  function rewriteSrcset(value) {
    if (typeof value !== 'string' || !value) return value;
    return value
      .split(',')
      .map(function (part) {
        var seg = part.trim().split(/\s+/);
        if (!seg[0]) return part;
        seg[0] = rewrite(seg[0]);
        return seg.join(' ');
      })
      .join(', ');
  }

  /* ---------- 1. setAttribute 拦截 ---------- */
  if (window.Element && Element.prototype.setAttribute) {
    var rawSet = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function (name, value) {
      var lname = String(name).toLowerCase();
      if (lname === 'src' || lname === 'href' || lname === 'poster' || lname === 'data-src' || lname === 'srcset') {
        value = setAttr(this, lname, value);
      }
      return rawSet.call(this, name, value);
    };
  }

  /* ---------- 2. 属性 setter 拦截 ---------- */
  function hookProp(proto, prop, getter) {
    if (!proto) return;
    var d = Object.getOwnPropertyDescriptor(proto, prop);
    if (!d || !d.set || !d.configurable) return;
    Object.defineProperty(proto, prop, {
      configurable: true,
      enumerable: d.enumerable,
      get: d.get,
      set: function (v) {
        try {
          return d.set.call(this, getter.call(this, v));
        } catch (e) {
          return d.set.call(this, v);
        }
      }
    });
  }

  function plain(v) {
    return rewrite(v);
  }

  hookProp(window.HTMLImageElement && HTMLImageElement.prototype, 'src', plain);
  hookProp(window.HTMLImageElement && HTMLImageElement.prototype, 'srcset', function (v) {
    return rewriteSrcset(v);
  });
  hookProp(window.HTMLScriptElement && HTMLScriptElement.prototype, 'src', plain);
  hookProp(window.HTMLLinkElement && HTMLLinkElement.prototype, 'href', plain);
  hookProp(window.HTMLMediaElement && HTMLMediaElement.prototype, 'src', plain);
  hookProp(window.HTMLSourceElement && HTMLSourceElement.prototype, 'src', plain);
  hookProp(window.HTMLInputElement && HTMLInputElement.prototype, 'src', plain);

  /* ---------- 3. 初始 HTML 中已解析的标签：就地修正 ---------- */
  var FIX_ATTRS = ['src', 'href', 'poster', 'data-src', 'srcset'];

  function fixElement(el) {
    if (!el || el.nodeType !== 1) return;
    var tag = el.tagName;
    if (tag === 'A' || tag === 'IFRAME' || tag === 'FORM') return; /* 导航/框架不动 */
    for (var k = 0; k < FIX_ATTRS.length; k++) {
      var attr = FIX_ATTRS[k];
      if (!el.hasAttribute || !el.hasAttribute(attr)) continue;
      var old = el.getAttribute(attr);
      var neo = attr === 'srcset' ? rewriteSrcset(old) : rewrite(old);
      if (neo !== old) {
        try {
          el.removeAttribute(attr);
          el.setAttribute(attr, neo);
        } catch (e) {}
      }
    }
  }

  function fixTree(node) {
    if (!node || node.nodeType !== 1) return;
    fixElement(node);
    var kids = node.getElementsByTagName ? node.getElementsByTagName('*') : null;
    if (!kids) return;
    for (var i = 0; i < kids.length; i++) fixElement(kids[i]);
  }

  /* ---------- 4. fetch / XHR 拦截 ---------- */
  if (window.fetch) {
    var rawFetch = window.fetch;
    window.fetch = function (input, init) {
      try {
        if (typeof input === 'string') {
          input = rewrite(input);
        } else if (input && input.url) {
          var mapped = rewrite(input.url);
          if (mapped !== input.url) input = new Request(mapped, input);
        }
      } catch (e) {}
      return rawFetch.call(this, input, init);
    };
  }

  if (window.XMLHttpRequest && XMLHttpRequest.prototype.open) {
    var rawOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      var args = Array.prototype.slice.call(arguments);
      args[1] = rewrite(url);
      return rawOpen.apply(this, args);
    };
  }

  /* ---------- 5. 动态节点监听 ---------- */
  function startObserver() {
    if (!window.MutationObserver || !document.documentElement) return;
    var mo = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === 'attributes') {
          fixElement(r.target);
        } else if (r.addedNodes && r.addedNodes.length) {
          for (var j = 0; j < r.addedNodes.length; j++) fixTree(r.addedNodes[j]);
        }
      }
    });
    mo.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: FIX_ATTRS
    });
  }

  /* ---------- 6. 线路切换浮层 ---------- */
  var PROBE = 'ui/3.0/selRoom/btn_createRoom_0_2.png';

  function probe(line) {
    return new Promise(function (resolve) {
      var url = MAP[line].prefix + PROBE + '?t=' + Date.now();
      var t0 = performance.now();
      var done = false;
      var timer = setTimeout(function () {
        if (!done) {
          done = true;
          resolve(null);
        }
      }, 8000);
      fetch(url, { cache: 'no-store' })
        .then(function (r) {
          return r.arrayBuffer().then(function (b) {
            return { ok: r.ok, bytes: b.byteLength };
          });
        })
        .then(function (info) {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve(info.ok && info.bytes > 0 ? Math.round(performance.now() - t0) : null);
        })
        .catch(function () {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve(null);
        });
    });
  }

  function setLine(id) {
    if (!MAP[id]) return;
    try {
      localStorage.setItem(KEY, id);
    } catch (e) {}
    document.location.reload();
  }
  window.__QTW = { getLine: function () { return cur; }, lines: LINES, setLine: setLine, rewrite: rewrite };

  function css() {
    return [
      '#qtw-panel{position:fixed;right:14px;bottom:14px;z-index:2147483000;font:12px/1.6 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;color:#e8f1ff}',
      '#qtw-btn{background:rgba(12,28,52,.92);border:1px solid #2f6fd0;border-radius:20px;padding:7px 14px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.4);color:#e8f1ff}',
      '#qtw-btn:hover{background:rgba(24,52,94,.95)}',
      '#qtw-body{display:none;background:rgba(9,20,38,.97);border:1px solid #2f6fd0;border-radius:10px;padding:10px;width:252px;box-shadow:0 10px 30px rgba(0,0,0,.55)}',
      '#qtw-body.open{display:block}',
      '.qtw-h{padding:2px 4px 8px;color:#8fb8ee;font-weight:600}',
      '.qtw-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 8px;border-radius:7px;cursor:pointer;margin-bottom:4px;background:rgba(255,255,255,.04)}',
      '.qtw-item:hover{background:rgba(47,111,208,.28)}',
      '.qtw-item.on{outline:1px solid #4c9bff;background:rgba(47,111,208,.4)}',
      '.qtw-tag{font-size:11px;color:#9fb4cf}',
      '.qtw-ms{font-size:11px;color:#59d18f;min-width:44px;text-align:right}',
      '.qtw-ms.bad{color:#ff8b8b}',
      '.qtw-foot{display:flex;justify-content:space-between;padding-top:6px;color:#7d94b2;gap:8px}',
      '.qtw-foot a{color:#8fb8ee;text-decoration:none}',
      '.qtw-foot span{cursor:pointer}'
    ].join('');
  }

  function buildPanel() {
    if (window.__QTW_NO_PANEL) return; /* 入口页自带线路选择，避免重复 UI */
    if (!document.body) return;
    var style = document.createElement('style');
    style.textContent = css();
    document.head.appendChild(style);

    var wrap = document.createElement('div');
    wrap.id = 'qtw-panel';

    var btn = document.createElement('div');
    btn.id = 'qtw-btn';
    btn.textContent = '线路：' + MAP[cur].name.replace(' 备用', '');
    btn.onclick = function () {
      body.classList.toggle('open');
    };

    var body = document.createElement('div');
    body.id = 'qtw-body';

    var head = document.createElement('div');
    head.className = 'qtw-h';
    head.textContent = '选择加速线路';
    body.appendChild(head);

    LINES.forEach(function (l) {
      var row = document.createElement('div');
      row.className = 'qtw-item' + (l.id === cur ? ' on' : '');
      row.setAttribute('data-line', l.id);
      var name = document.createElement('div');
      name.innerHTML = '<div>' + l.name + '</div><div class="qtw-tag">' + l.tag + '</div>';
      var ms = document.createElement('div');
      ms.className = 'qtw-ms';
      ms.textContent = '—';
      row.appendChild(name);
      row.appendChild(ms);
      row.onclick = function () {
        if (l.id === cur) {
          body.classList.remove('open');
          return;
        }
        setLine(l.id);
      };
      body.appendChild(row);
    });

    var foot = document.createElement('div');
    foot.className = 'qtw-foot';
    var test = document.createElement('span');
    test.textContent = '测速';
    test.onclick = function () {
      test.textContent = '测速中…';
      var jobs = LINES.map(function (l) {
        var row = body.querySelector('[data-line="' + l.id + '"] .qtw-ms');
        row.textContent = '…';
        return probe(l.id).then(function (ms) {
          row.textContent = ms === null ? '失败' : ms + 'ms';
          row.className = 'qtw-ms' + (ms === null ? ' bad' : '');
        });
      });
      Promise.all(jobs).then(function () {
        test.textContent = '重新测速';
      });
    };
    var entry = document.createElement('a');
    entry.textContent = '线路说明';
    entry.href = BASE_PATH + 'mirrors.html';
    foot.appendChild(test);
    foot.appendChild(entry);
    body.appendChild(foot);

    wrap.appendChild(body);
    wrap.appendChild(btn);
    document.body.appendChild(wrap);

    /* 首页自动展开一次，方便首次选择线路 */
    var isHome = /^\/?(?:index\.html)?$/.test(location.pathname.slice(BASE_PATH.length));
    if (isHome) {
      body.classList.add('open');
      test.click();
    }
  }

  /* ---------- 启动 ---------- */
  fixTree(document.documentElement);
  startObserver();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      fixTree(document.body);
      buildPanel();
    });
  } else {
    fixTree(document.body);
    buildPanel();
  }
})();