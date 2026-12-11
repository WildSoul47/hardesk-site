# hardesk-site

[www.hardesk.com](https://www.hardesk.com) 的源码，独立于引擎仓库 [WildSoul47/hardesk](https://github.com/WildSoul47/hardesk)。React 19 + TypeScript + Tailwind v4。`tsx scripts/build.tsx` 用 `renderToStaticMarkup` 把每个页面直出成完整的静态 HTML——零客户端 JS，没有路由，没有水合。

## 常用命令

```bash
pnpm install
pnpm build       # 类型检查 → Tailwind → 生成 dist/（页面、404、sitemap）
pnpm verify      # 产物自检：内链、锚点、JSON-LD、canonical、sitemap，外加 Quickstart 与引擎 README 的同步校验
pnpm preview     # 本地预览 http://localhost:4321（行为对齐线上：尾斜杠、_headers、404）
```

## 内容的事实来源

页面只写引擎公开仓里核实得了的东西。改了产品，先同步这里：

| 官网内容 | 事实来源（都在引擎仓库 `WildSoul47/hardesk` 里） |
| --- | --- |
| Quickstart 的命令 | 引擎的 `README.md`。`pnpm quickstart:sync` 重新生成 `src/data/quickstart.generated.ts`，CI 会校验两者一致 |
| 界面名称 | `hardesk/frontend/src/locales/langs/en-us/` |
| 工作流、节点、出口规则 | `workflows/SCHEMA.md`、`GLOSSARY.md` |
| 部署形态 | `hardesk/docker/deploy.yml`、`hardesk/Dockerfile` |
| 对比表 | 各竞品的官方文档，表旁标了核对日期 |

同步脚本找引擎 README 的顺序：环境变量 `HARDESK_ENGINE_README` 指的本地文件 → 本机克隆的引擎仓库（本仓库放在引擎仓库文件夹里时是上一级的 `README.md`，并排摆放时是 `../hardesk/README.md`）→ GitHub 上 `master` 的原文。

本机的摆放方式：本仓库克隆在引擎仓库的文件夹里，与引擎代码 `hardesk/` 并排，引擎仓库的 `.gitignore` 会忽略它。

```
hardesk/                 引擎仓库
├── hardesk/             引擎代码
└── hardesk-site/        本仓库（独立仓库）
```

`src/consts.ts` 放品牌、域名和导航。`scripts/build.tsx` 里的 `ROUTES` 是站点地图的单一真相：页面、sitemap、canonical、结构化数据都从它出。

## 部署

正式站 `https://www.hardesk.com` 由 Cloudflare Workers Static Assets 提供。`wrangler.jsonc` 将 `www.hardesk.com` 路由接到静态站。`wrangler.www.jsonc` 将裸域名 `hardesk.com` 和 `www` 的 HTTP 请求 301 跳转到正式站，保留路径和查询参数。两个域名使用 Cloudflare 代理的 DNS 记录。

```bash
pnpm build
pnpm verify
npx wrangler@4 deploy
npx wrangler@4 deploy --config wrangler.www.jsonc  # 仅在跳转配置变更时发布
```

Wrangler 使用 `wrangler login` 或 `CLOUDFLARE_API_TOKEN` 授权。

## 分享卡片图

`public/og.png`（1200×630）由 `scripts/og-source.html` 截图而来。改了品牌色或标语后，用浏览器按 1200×630 打开源稿，截图覆盖。

## 站点图标

`public/favicon.svg`、`favicon.ico`（16／32／48）和 `apple-touch-icon.png`（180）出自同一个标志。换了图标后，把 `scripts/build.tsx` 里的 `ICON_VERSION` 加一——浏览器对站点图标缓存得极狠，地址不变不会重新取。位图要按固定像素尺寸渲染，不要用 `100vw` 这类相对尺寸截图。
