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
