# hardesk.com

官网源码：React 19 + TypeScript + Tailwind v4。`tsx scripts/build.tsx` 用 `renderToStaticMarkup` 把每个页面直出成完整的静态 HTML——零客户端 JS，没有路由，没有水合。

## 常用命令

```bash
pnpm install
pnpm build       # 类型检查 → Tailwind → 生成 dist/（页面、404、sitemap）
pnpm verify      # 产物自检：内链、锚点、JSON-LD、canonical、sitemap，外加 Quickstart 与 README 的同步校验
pnpm preview     # 本地预览 http://localhost:4321（行为对齐线上：尾斜杠、_headers、404）
```

## 内容的事实来源

页面只写公开仓里核实得了的东西。改了产品，先同步这里：

| 官网内容 | 事实来源 |
| --- | --- |
| Quickstart 的命令 | 仓库根 `README.md`。`pnpm quickstart:sync` 重新生成 `src/data/quickstart.generated.ts`，CI 会校验两者一致 |
| 界面名称 | `hardesk/frontend/src/locales/langs/en-us/` |
| 工作流、节点、出口规则 | `workflows/SCHEMA.md`、`GLOSSARY.md` |
| 部署形态 | `hardesk/docker/deploy.yml`、`hardesk/Dockerfile` |
| 对比表 | 各竞品的官方文档，表旁标了核对日期 |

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
