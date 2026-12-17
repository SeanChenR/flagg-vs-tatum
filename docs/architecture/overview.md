# 系統概觀

Astro 在建置時把兩份 JSON 和數據定義轉成單頁 HTML，部署在 Vercel。瀏覽器只向 NBA 官方 CDN 載入球員照與隊徽，無需即時讀取比賽資料。

## 更新資料

- `bun run update` 手動啟動 `scripts/update.ts`，使用台灣日期，依序抓取兩位球員的 Basketball Reference 球員頁與例行賽逐場頁，每次連線後至少等四秒才發出下一次請求。沒有排程。
- `scripts/update.service.ts` 集中組合網址，接收日期、抓取及寫入函式。`scripts/parse.logic.ts` 讀取指定賽季的傳統與進階列，以及逐場表格。連線、解析失敗或出賽數不合時，流程會在寫檔前停止。
- `src/data/stats.json` 保存球員資料與 23 項數值，沒有命中率時以 `null` 表示。`src/data/gameLog.json` 依日期由早到晚保存比賽，未出賽時只有個人數據為 `null`，仍保留球隊比分。兩檔都有賽季、來源及更新日期。
- 更新後執行 `bun test`，以逐場紀錄核對出賽數、場均得分、籃板與助攻，再執行 `bun run build`。

## 頁面

- `src/pages/index.astro` 在繪製前讀取 `localStorage.theme`，沒有手動設定時採用系統主題。頁尾從數據檔與 `package.json` 取得日期、來源與版本。
- `PlayerHero` 顯示球員、戰績與領先項數。SVG 以各自實際出賽順序繪製得分。`src/lib/gameLog.logic.ts` 計算戰績與場均時跳過未出賽場次。
- `GameLog` 預設輸出兩份 `GameTable`，腳本載入後才啟用球員切換。表格由最新一場開始，固定對手欄與表頭，比分以球員所屬球隊在前。
- `StatSection` 與 `StatRow` 依 `src/data/statDefs.ts` 顯示傳統和進階數據。`src/lib/compare.logic.ts` 判斷領先者，失誤越低越好，出賽、上場時間、使用率不比高低，平手或缺值不加亮。進階解釋支援滑鼠移入、鍵盤聚焦與觸控，按 Esc 或點別處可關閉。
