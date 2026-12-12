# Bansheng 伴生乳酪

伴生乳酪品牌官網，Next.js 16 ＋ React 19。線上網址：https://bansheng.vercel.app

## 開發

需要 Node.js 20.9 以上。

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## 部署

推上 `main` 後由 Vercel 自動部署。PR 會跑 GitHub Actions CI（lint + build）。
