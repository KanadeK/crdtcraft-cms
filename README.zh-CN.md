# CRDTCraft CMS

CRDTCraft CMS 是一个本地优先的静态站 CMS：内容默认保存在浏览器 IndexedDB，
支持离线编辑、Yjs CRDT 合并演示、字段级冲突时间线、加密备份，以及 Markdown、
JSON 和 Astro content collection 导出。

```bash
npm ci
npm run dev
```

当前状态：`v0.1.0`。

![CRDTCraft CMS 运行截图](docs/screenshot.png)

## 核心价值

- 无传统后端，默认不上传内容。
- 两个浏览器会话可离线编辑后合并。
- 导出结果适合 Astro、通用 Markdown 和备份归档。

## 验证

```bash
npm run lint
npm run typecheck
npm run test:coverage
npm run test:e2e
npm run build
npm run package
make verify
make demo
make package
make release-check
```

更多说明见 `docs/`。

## 功能

- 管理文章、页面、标签和媒体元数据。
- 使用 IndexedDB 保存离线内容，刷新后仍可恢复。
- 使用 Yjs 合并两个浏览器会话的编辑事件。
- 展示冲突时间线和字段来源。
- 导出 Markdown、JSON 和 Astro content collection。
- 使用 Web Crypto 生成 AES-GCM 加密备份并恢复。

## 架构

`src/core/` 是可独立测试的领域核心，包含 schema、样例、CRDT、导出和备份逻辑；
`src/adapters/` 负责 IndexedDB 与导出打包；React 界面只调用这些真实逻辑。

## 样例数据

`examples/technical-blog/` 与 `examples/product-docs/` 各包含 8 篇合成内容和 2 个刻意冲突场景。
样例内容随仓库发布，可离线复现。

## 隐私与限制

默认无遥测、无账号、无远程同步。`v0.1.0` 的在线能力仅为 GitHub Pages 演示样例；
真实用户数据不会被包含在部署产物中。

## 路线图

- 显式 Git 工作区导入导出。
- 更完整的 Markdown 编辑命令。
- 媒体文件校验与导出。
- 保持默认本地优先的可插拔同步适配器。
