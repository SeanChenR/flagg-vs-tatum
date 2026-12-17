# 本機開發與驗證

> **什麼時候要讀**：要在本機把專案跑起來、驗證改動是否真的有效時。
> Dev 和 Reviewer 驗證時都照這份做。**只寫實際跑過、確定可行的步驟。** 照著做失敗時，修正這份文件。

最後確認可行：2026-12-18

## 需要先裝的

- Bun 1.4（用 `bun --version` 確認）。不需要 Node、npm。

## 第一次設定

1. `bun install`
2. 不需要 `.env`，沒有任何密鑰或後端。

## 啟動

| 服務 | 指令 | 怎麼知道起來了 |
|---|---|---|
| 開發伺服器 | `bun run dev` | log 出現 `Dev server running at http://localhost:4321`；改檔案會自動更新。 |
| build 結果預覽 | `bun run build && bun run preview --port 4322` | 打開 <http://localhost:4322>。dev 模式右下角有 Astro 工具列，截圖驗證時用預覽比較乾淨。 |

## 登入

不需要，沒有登入。

## 測試資料

- 賽季平均在 `src/data/stats.json`，例行賽逐場紀錄在 `src/data/gameLog.json`。改完要重新 build。
- 某項沒有值時填 `null`，頁面會顯示「—」。
- 手動執行 `bun run update` 會依序讀取 Basketball Reference 的四頁資料，完成後用 `bun test` 比對場均。指令沒有快取，每次執行都會重新連線四次；除錯解析時，把頁面存到 `.scratch/` 再直接呼叫 `scripts/parse.logic.ts`，不要重複執行指令。

## 怎麼驗證各種改動

| 改到的地方 | 怎麼驗證 |
|---|---|
| 比較規則（`src/lib/`） | `bun test` |
| 型別、元件 | `bun run typecheck` |
| 畫面、主題、浮層 | 啟動預覽後用 Orca 瀏覽器開頁面截圖（`orca tab create --url ...`、`orca screenshot`）。 |
| 深淺色 | `orca set media --color-scheme dark` 或 `light` 後重新載入；切換鈕、重新整理後的選擇存在 `localStorage.theme`，要重設時 `localStorage.clear()`。 |
| 手機寬度 | 用 `orca viewport --page <頁面 ID> --width 375 --height 812 --mobile`，重新整理後以 `orca eval --page <頁面 ID> --expression '[document.documentElement.scrollWidth,document.documentElement.clientWidth]'` 檢查寬度。完成後用 `orca viewport --page <頁面 ID> --reset`。 |
| 逐場紀錄 | 桌面用 Tab 選取球員再按 Enter 或空白鍵切換。手機橫捲到正負值欄，垂直捲到開季，確認第一欄與表頭固定。 |
| 數據檔、頁尾 | 改 `stats.json` 或 `package.json` 的 `version` 後重新 `bun run build`，檢查 `dist/index.html`。 |

## 外部服務

| 服務 | 本機怎麼處理 |
|---|---|
| NBA 官方 CDN（照片、logo） | 瀏覽器直接載入。Orca 瀏覽器的 User-Agent 含 `Electron`，CDN 會拒絕這種請求，圖片會全部載入失敗；驗證前先執行 `orca set headers --headers '{"User-Agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36"}'`。 |

## 常見問題

| 症狀 | 解法 |
|---|---|
| 圖片載入失敗（頁面上只看到縮寫字母） | 見上面「外部服務」，Orca 瀏覽器要先改 User-Agent。 |
| `bun run typecheck` 說不支援 TypeScript 7 | `typescript` 要固定在 6，見 `docs/rules/frontend.md`。 |
| `NBA 的圖片網址亂填還是有圖` | CDN 的 `/headshots/` 底下不存在的 ID 會回傳灰色人形剪影（HTTP 200），不是錯誤。 |
