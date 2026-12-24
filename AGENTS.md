# flagg-vs-tatum

2026-27 NBA 賽季 Cooper Flagg 與 Jayson Tatum 的數據比較頁。純前端，Astro 靜態輸出，部署在 Vercel。

這份是給 AI agent 和新成員的入口。只放這個專案才有的事；所有專案共通的規則在全域的 AGENTS.md。

## 常用指令

| 要做的事 | 指令 |
|---|---|
| 安裝依賴 | `bun install` |
| 手動更新賽季平均和逐場紀錄（會連線 Basketball Reference） | `bun run update` |
| 更新本季尚未收錄的 MVP 榜（連線 NBA.com） | `bun run update:mvp` |
| 本機啟動（<http://localhost:4321>） | `bun run dev` |
| typecheck | `bun run typecheck` |
| 測試 | `bun test` |
| build（輸出到 `dist/`） | `bun run build` |
| 預覽 build 結果 | `bun run preview` |
| 依賴漏洞檢查 | `bun audit` |

## 動手前必讀

- 新增或升級任何依賴、改頁面或數據檔之前 → [`docs/rules/frontend.md`](docs/rules/frontend.md)：依賴的漏洞檢查、數據檔和圖片的規定。

新增 `docs/rules/` 的規則時，在這裡加一行。

## 文件在哪裡

| 資料夾 | 內容 |
|---|---|
| [`docs/rules/`](docs/rules/) | 改之前必須遵守的規則 |
| [`docs/decisions/`](docs/decisions/) | 當初為什麼這樣決定（ADR） |
| [`docs/architecture/`](docs/architecture/) | 系統現在怎麼運作 |
| [`docs/plans/`](docs/plans/) | 正在做和之後想做的事 |
