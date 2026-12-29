# QQ堂怀念版 · 全站离线镜像（qt-web）

`http://qqt.95hyc.cn/` 的全站离线镜像存档。站点原名为《QQ堂》怀念版（历史版本客户端），收录 2004–2022 年共 33 个历史版本客户端网页版入口。

- 抓取时间：2026-12-29
- 镜像规模：315 个文件 / 约 48.1 MB
- 抓取方式：Playwright 全站遍历（含 hover / 点击 / 滚动 / 按键触发懒加载）+ 静态资源路径展开 + 数字序列帧补齐

## 在线访问

| 线路 | 地址 | 说明 |
| --- | --- | --- |
| 主站 | https://ytpdre.github.io/qt-web/ | GitHub Pages，唯一可完整渲染的在线线路 |
| 分流入口 | https://ytpdre.github.io/qt-web/mirrors.html | 各线路汇总页 |
| GitHub 仓库 | https://github.com/ytpdre/qt-web | 源仓库 |
| AtomGit 仓库 | https://atomgit.com/aztcd/qt-web | 国内代码源，内容与 GitHub 一致 |
| 原站 | http://qqt.95hyc.cn/ | 存档来源 |

## 离线整站包

Release 中提供 `qt-web-offline.zip`（约 42 MB，358 条目）。下载解压后直接用浏览器打开 `index.html`，无需网络与服务器。

- GitHub：https://github.com/ytpdre/qt-web/releases/latest
- AtomGit：https://atomgit.com/aztcd/qt-web/releases

## 加速与镜像说明

- **gh-proxy 资源加速**：`https://v6.gh-proxy.com/https://raw.githubusercontent.com/ytpdre/qt-web/main/<路径>`，代理 raw 单文件下载（实测 200）。该代理对 `github.io` Pages 域名不支持（返回 404），因此不能作为整站浏览入口。
- **jsDelivr**：`https://cdn.jsdelivr.net/gh/ytpdre/qt-web@main/<路径>` 可加速静态资源，但对 HTML 返回 `text/plain`，浏览器会显示源码而非渲染页面。
- **AtomGit**：平台自 2024 年起提供 Pages 服务（形如 `https://<用户>.atomgit.net/<仓库>/`），需在仓库后台安装并开启 Pages 应用，且需通过 G-star 项目认证；当前仓库尚未开通，故 AtomGit 目前承担代码源与离线包分发角色。`atomgit.net` 域名在当前网络下返回 403 Non-compliance，需备案/合规后方可正常访问。
- 站点未做后端，全部为静态文件，任何静态托管均可直接部署。

## 目录结构

```
index.html             首页（版本选择）
mirrors.html           镜像分流入口页
0.1.html ~ 5.2.html    33 个历史版本客户端页面
ico/                   站点图标与素材
source/                各版本页面资源（JS / CSS / 图片 / 音乐 / 视频）
QQpet/                 宠物页（iframe 嵌入）
manifest.json          全量文件清单（path / size / sha256）
```

## 版本时间线

| 存档页 | 版本 | 存档页 | 版本 |
| --- | --- | --- | --- |
| 0.1.html | 0.1 | 2.1.html | 2.1 |
| 0.2.html | 0.2 | 2.2.html | 2.2 |
| 0.3.html | 0.3 | 3.0.html | 3.0 |
| 0.4.html | 0.4 | 3.1.html | 3.1 |
| 0.5.html | 0.5 | 3.2.html | 3.2 |
| 0.6.html | 0.6 | 3.3.html | 3.3 |
| 0.7.html | 0.7 | 3.4.html | 3.4 |
| 0.8.1.html | 0.8.1 | 4.0.html | 4.0 |
| 0.8.2.html | 0.8.2 | 4.1.html | 4.1 |
| 0.9.1.html | 0.9.1 | 4.2.html | 4.2 |
| 0.9.2.html | 0.9.2 | 4.3.html | 4.3 |
| 1.1.html | 1.1 | 5.0.html | 5.0 |
| 1.2.html | 1.2 | 5.1.html | 5.1 |
| 1.3.html | 1.3 | 5.2.html | 5.2 |
| 1.4.html | 1.4 | | |
| 1.5.html | 1.5 | | |
| 1.6.1.html | 1.6.1 | | |
| 1.6.2.html | 1.6.2 | | |
| 2.0.html | 2.0 | | |

页面内版本切换由 JS `window.location` 触发，选择版本后进入对应 `X.Y.html`。

## 离线化处理

1. 站内绝对链接 `http://qqt.95hyc.cn/` 与 `https://qqt.95hyc.cn/` 统一替换为空路径，改为相对引用。
2. 移除站长统计脚本 `sdk.51.la/js-sdk-pro.min.js` 及 `LA.init(...)` 调用。
3. `manifest.json` 记录每个文件的 path / size / sha256，可直接用于完整性校验。
4. 源站已 404 的 4 个宠物脚本（`QQpet/pet/swfData*.js`）保留缺失状态，不影响首页与版本页加载。

## 声明

本项目仅为个人技术存档，游戏内容与素材版权归腾讯及相关权利人所有，不得用于任何商业用途。如权利人提出异议，将立即删除。
