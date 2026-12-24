# 前端規則

> 什麼時候要讀：新增或升級任何依賴、改頁面或數據檔之前

## 必守

1. **裝或升級依賴後，`bun audit` 不能有任何漏洞回報；`bun.lock` 裡的 Vite 不能低於 8.4.2。**
   - 為什麼：Vite 在 2026-10 到 2026-12 連續公告多個漏洞（例如 GHSA-rq7h-c2jc-7f22、GHSA-vfpm-58rq-9qcg），8.3.2 以下和 8.4.0-beta.1 都受影響，dev server 可能把專案以外的檔案送出去。
   - 由什麼強制：無。Dev 在完成報告附上 `bun audit` 的輸出。
   - `package.json` 的 `overrides` 把 `css-what` 固定在 `^8.1.0`：astro 依賴的 `svgo > css-select` 帶進 7.0.0，有三個 moderate 漏洞（GHSA-4x64-245j-54h4 等，修在 8.1.0）。這是跨大版本的 override，svgo 和 css-select 是照 7 寫的；等上游 svgo 升級到不再依賴 css-what 7 後移除，移除後要再跑 `bun audit` 和 `bun run build`。
   - 同一份 `overrides` 把 `domutils` 固定在 `^4.1.2`。Astro 透過 `svgo > css-select` 帶入的 3.2.2 有兩個 high、四個 moderate 漏洞（包含 GHSA-42h4-gpjh-8xhf 和 GHSA-67qx-9g9r-35qr）。這是跨大版本的覆寫。等上游支援已修補的版本後移除，再跑 `bun audit`、`bun run typecheck`、`bun test` 和 `bun run build`，逐檔比對前後的 `dist/`。
   - `typescript` 固定在 6：`astro check`（`bun run typecheck`）還不支援 TypeScript 7。等 Astro 支援後再升。

2. **頁面上的數字只能來自數據檔，不能寫死在頁面或元件裡。數據檔要帶更新日期和來源。**
   - 為什麼：之後會每天自動更新，更新只改數據檔。數字散在別處就會有沒更新到的舊值。
   - 由什麼強制：無。

3. **球員照片和球隊 logo 用 NBA 官方 CDN 的網址，不把圖檔存進 repo。**
   - 為什麼：這些圖有版權，這是公開的 repo。
   - 由什麼強制：無。

4. **版本號只放 `package.json` 的 `version`，頁尾顯示同一個值。**
   - 為什麼：有人回報畫面有問題時，要知道是哪一版。
   - 由什麼強制：無。

5. **賽季與逐場數據用 `bun run update`，MVP 榜用 `bun run update:mvp`，不手動改數據檔。更新指令每次執行每個網址只抓一次、請求之間至少隔 4 秒；抓取或解析失敗時不寫入任何數據檔。**
   - 原因：Basketball Reference 的使用條款不歡迎自動抓取，量要壓到最低。逐場紀錄有上千個數字，寫進一半的資料比留著舊資料更糟。
   - MVP 榜只抓彙整頁和未收錄期別。每期須有連續的第 1 到 15 名。上週名次與上一期實際排名不符時，單筆印出警告，兩筆以上視為解析失敗。畫面只用實際排名算變化。
   - 失敗時最多再試一次，還是失敗就停下來，不要換別的抓法。

## 建議

- 每個原始碼檔案第一行寫一句繁中說明，讓人不用讀完就知道要不要打開它。
- 測試放在被測的檔案旁邊。

## 相關

無
