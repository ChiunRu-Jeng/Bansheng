# 伴生乳酪 Bansheng — 官網

伴生乳酪的品牌 landing page，部署在 Vercel（https://bansheng.vercel.app），`main` 合併後自動上線。

## 技術

- Next.js 16（App Router）＋ React 19 ＋ TypeScript（strict）
- 單頁網站：`app/page.tsx`（Client Component，含導覽列、口味切換、捲動動畫）、`app/layout.tsx`（metadata、字體）、`app/globals.css`（全部樣式）
- 不使用 Tailwind 或 CSS 框架；樣式集中在 `globals.css`，顏色與字體用 `:root` 的 CSS 變數（`--cream`、`--ink`、`--gold`、`--serif`、`--sans`、`--latin` 等），新增樣式請沿用這些變數
- 字體透過 `next/font/google` 載入（Noto Sans TC、Noto Serif TC、Cormorant Garamond），不要再加 `<link>` 引 Google Fonts
- ESLint 9 flat config（`eslint.config.mjs`）

## 常用指令

- `npm run dev`：本機開發（http://localhost:3000）
- `npm run lint`：ESLint
- `npm run build`：正式建置（同時做型別檢查），送 PR 前必須通過
- Node 版本需 >= 20.9

## 慣例

- 網站文案一律使用**繁體中文（台灣用語）**，`<html lang="zh-Hant">`
- 品牌語氣：溫柔、日常、不浮誇；主打北海道乳酪、手工乳酪球與冷藏生乳酪蛋糕。標語「每一口，都是日常的溫柔相伴」
- 圖片目前是 `.ph` 佔位框，換真實照片時用 `next/image`
- 不要提交 `.env*`、`node_modules`、`.next`
- 分支 → PR → CI（lint + build）通過後再合併到 `main`
