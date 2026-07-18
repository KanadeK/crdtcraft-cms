# CRDTCraft CMS

CRDTCraft CMS 是一个本地优先的静态站 CMS：内容默认保存在浏览器 IndexedDB，
支持离线编辑、Yjs CRDT 合并演示、字段级冲突时间线、加密备份，以及 Markdown、
JSON 和 Astro content collection 导出。

```bash
npm ci
npm run dev
```

当前状态：`v0.1.0`。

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
