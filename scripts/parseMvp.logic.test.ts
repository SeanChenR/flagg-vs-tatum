// 只用自製的榜單片段驗證文章解析與跨期核對。
import { expect, test } from "bun:test";
import { parseMvpArticle, parseMvpIndex, verifyLastWeek } from "./parseMvp.logic";

const article = `1.  Luka Dončić, Los Angeles Lakers
Last week: No. 2
2. Nikola Jokić, Denver Nuggets
Last week: Not ranked
3. Shai Gilgeous-Alexander, Oklahoma City Thunder
4. A Four, Team A
5. A Five, Team B
6. A Six, Team C
7. A Seven, Team D
8. A Eight, Team E
9. A Nine, Team F
10. A Ten, Team G
The next five:
11. Player Eleven, Team H; 12. Player Twelve, Team I; 13. Player Thirteen, Team J; 14. Player Fourteen, Team K; 15. Player Fifteen, Team L.`;

test("解析前十名與末五名並保留姓名原文", () => {
  const { rankings, lastWeek } = parseMvpArticle(article);
  expect(rankings).toHaveLength(15);
  expect(rankings.slice(0, 3)).toEqual([
    { rank: 1, name: "Luka Dončić", team: "Los Angeles Lakers" },
    { rank: 2, name: "Nikola Jokić", team: "Denver Nuggets" },
    { rank: 3, name: "Shai Gilgeous-Alexander", team: "Oklahoma City Thunder" },
  ]);
  expect(rankings[14]).toEqual({ rank: 15, name: "Player Fifteen", team: "Team L" });
  expect(lastWeek.get("Luka Dončić")).toBe(2);
  expect(lastWeek.get("Nikola Jokić")).toBeNull();
});

test("少一名時拒絕整期", () => {
  expect(() => parseMvpArticle(article.replace("7. A Seven, Team D", ""))).toThrow();
});

test("名次重複時拒絕整期", () => {
  expect(() => parseMvpArticle(article.replace("14. Player", "13. Player"))).toThrow();
});

test("彙整頁只收本季例行賽，跨年排序且同一期只抓一次", () => {
  const html = `<a href="/news/kia-mvp-ladder-jan-8-2027">Jan</a>
    <a href="https://www.nba.com/news/kia-mvp-ladder-nov-6-2026">Nov</a>
    <a href="/news/kia-mvp-ladder-nov-6-2026">Nov</a>
    <a href="/news/kia-mvp-ladder-nov-7-2025">Past</a>
    <a href="/news/kia-mvp-ladder-preseason-watchlist">Watchlist</a>
    <a href="/news/finals-mvp-ladder-jun-5-2027">Finals</a>`;
  expect(parseMvpIndex(html, "2026-27")).toEqual([
    { date: "2026-11-06", url: "https://www.nba.com/news/kia-mvp-ladder-nov-6-2026" },
    { date: "2027-01-08", url: "https://www.nba.com/news/kia-mvp-ladder-jan-8-2027" },
  ]);
});

test("核對上週名次，Not ranked 也必須符合上期榜單", () => {
  const { rankings, lastWeek } = parseMvpArticle(article);
  const prior = [{ ...rankings[0], rank: 2 }];
  expect(verifyLastWeek(lastWeek, prior)).toBeUndefined();
  expect(verifyLastWeek(lastWeek, [...prior, { ...rankings[1], rank: 11 }]))
    .toBe("Nikola Jokić: Last week Not ranked, actual 11");
});

test("同一期兩筆不一致時報錯", () => {
  const { rankings, lastWeek } = parseMvpArticle(article);
  expect(() => verifyLastWeek(lastWeek, rankings)).toThrow("Nikola Jokić");
});

test("收錄全名月份並保留原網址，排除季前及總冠軍賽", () => {
  const html = `<a href="/news/kia-mvp-ladder-november-6-2026">November</a>
    <a href="/news/kia-mvp-ladder-watchlist-october-16-2026">Watchlist</a>
    <a href="/news/finals-mvp-ladder-june-10-2026">Finals</a>`;
  expect(parseMvpIndex(html, "2026-27")).toEqual([
    { date: "2026-11-06", url: "https://www.nba.com/news/kia-mvp-ladder-november-6-2026" },
  ]);
});

test("即使已有正常期別，月份拼錯也要報錯", () => {
  const html = `<a href="/news/kia-mvp-ladder-nov-6-2026">November</a>
    <a href="/news/kia-mvp-ladder-novembrr-13-2026">Typo</a>`;
  expect(() => parseMvpIndex(html, "2026-27")).toThrow("novembrr");
});
