# 本機開發與驗證

> **什麼時候要讀**：要在本機把專案跑起來、驗證改動是否真的有效時。
> Dev 和 Reviewer 驗證時都照這份做。**只寫實際跑過、確定可行的步驟。** 照著做失敗時，修正這份文件。

最後確認可行：2026-12-16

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

- 頁面上所有數字都來自 `src/data/stats.json`（換球員或更新數據只改這個檔案，改完要重新 build）。
- 某項沒有值時填 `null`，頁面會顯示「—」。
- 數據是手動從 Basketball Reference 球員頁抄下來的；沒有自動抓取的腳本。

## 怎麼驗證各種改動

| 改到的地方 | 怎麼驗證 |
|---|---|
| 比較規則（`src/lib/`） | `bun test` |
| 型別、元件 | `bun run typecheck` |
| 畫面、主題、浮層 | 啟動預覽後用 Orca 瀏覽器開頁面截圖（`orca tab create --url ...`、`orca screenshot`）。 |
| 深淺色 | `orca set media --color-scheme dark` 或 `light` 後重新載入；切換鈕、重新整理後的選擇存在 `localStorage.theme`，要重設時 `localStorage.clear()`。 |
| 手機寬度 | Orca 的 `orca set device` 沒有 375px 的選項；在頁面用 `orca eval` 放一個 375px 寬的 `<iframe src="/">` 檢查 `scrollWidth` 與截圖。 |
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
