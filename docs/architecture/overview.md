# 系統概觀

Astro 在建置時用三份 JSON 和數據定義產生三個靜態頁面，部署在 Vercel。瀏覽器只向 NBA 官方 CDN 載入球員照與隊徽，無需即時讀取比賽資料。

## 更新資料

- `bun run update` 手動啟動 `scripts/update.ts`，使用台灣日期，依序抓取兩位球員的 Basketball Reference 球員頁與例行賽逐場頁，每次連線後至少等四秒才發出下一次請求。沒有排程。
- `scripts/update.service.ts` 集中組合網址，接收日期、抓取及寫入函式。`scripts/parse.logic.ts` 讀取指定賽季的傳統與進階列，以及逐場表格。連線、解析失敗或出賽數不合時，流程會在寫檔前停止。
- `src/data/stats.json` 保存球員資料與 23 項數值，沒有命中率時以 `null` 表示。`src/data/gameLog.json` 依日期由早到晚保存比賽，未出賽時只有個人數據為 `null`，仍保留球隊比分。兩檔都有賽季、來源及更新日期。
- 更新後執行 `bun test`，以逐場紀錄核對出賽數、場均得分、籃板與助攻，再執行 `bun run build`。

- `bun run update:mvp` 獨立執行 `scripts/updateMvp.ts`，使用台灣日期，請求間至少隔四秒。`updateMvp.service.ts` 先讀 NBA.com 彙整頁，再按日期抓缺少的例行賽文章。沒有新期就不寫檔。
- `scripts/parseMvp.logic.ts` 核對每期第 1 到 15 名及作者列出的上週名次。單期一筆不符時列出警告，兩筆以上、抓取失敗或名次不完整都中止。全部成功後用暫存檔替換 `src/data/mvp.json`，只保存賽季、來源、更新日、期別日期、文章網址與排名事實。

## 頁面

頂部的「長條比較」、「儀表板」和「MVP 榜」是一般連結，以 `aria-current="page"` 標示所在頁面。切換時重新載入整頁，不需要 JavaScript，也不記錄上次的版面。

- `/`（`src/pages/index.astro`）使用 `src/components/classic/` 的 `PlayerHero` 顯示球員對決與領先項數，`StatSection` 和 `StatRow` 用長條比較賽季數據。
- `/dashboard`（`src/pages/dashboard.astro`）使用 `src/components/dashboard/` 的 `PlayerHero` 顯示球員卡、戰績、領先項數與 SVG 得分走勢，`StatSection` 和 `StatRow` 並列傳統與進階數據。只有這頁讀取逐場紀錄，`src/lib/gameLog.logic.ts` 計算戰績與場均時跳過未出賽場次。
- 儀表板的 `GameLog` 預設輸出兩份 `GameTable`，腳本載入後才啟用球員切換。表格由最新一場開始，固定對手欄與表頭，比分以球員所屬球隊在前。

- `/mvp`（`src/pages/mvp.astro`）以 `stats.json` 的姓名及照片搭配 MVP 榜單，呈現主角、逐期走勢與最新一期完整排名。`src/lib/mvp.logic.ts` 用相鄰期別的實際名次計算變化，未上榜以空值保留，折線在該期中斷。

長條比較與儀表板各自載入 `global.css`，MVP 榜沿用儀表板樣式並加上自己的 `stage.css`。共用的 `ThemeInit` 在繪製前讀取 `localStorage.theme`，沒有手動設定時採用系統主題。`ThemeToggle` 儲存選擇，`SiteFooter` 從數據檔與 `package.json` 取得日期、來源與版本。

長條比較和儀表板共用 `stats.json`、`src/data/statDefs.ts` 的 23 項定義與 `src/lib/format.ts` 的格式化規則。`src/lib/compare.logic.ts` 判斷領先者，失誤越低越好，出賽、上場時間、使用率不比高低，平手或缺值不加亮。進階解釋支援滑鼠移入、鍵盤聚焦與觸控，按 Esc 或點別處可關閉。
