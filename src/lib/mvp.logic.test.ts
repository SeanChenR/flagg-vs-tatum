// 以相鄰週的名次驗證變化與整季摘要。
import { expect, test } from "bun:test";
import { rankChange, rankHistory, rankSummary } from "./mvp.logic";

const player = { name: "Jayson Tatum", team: "Boston Celtics", rank: 4 };
const prior = { date: "2026-11-06", url: "https://example.org", rankings: [{ ...player, rank: 6 }] };

test("上升兩名", () => {
  expect(rankChange(player, prior)).toEqual({ kind: "up", places: 2 });
});

test("下滑三名", () => {
  expect(rankChange({ ...player, rank: 9 }, prior)).toEqual({ kind: "down", places: 3 });
});

test("連兩期同名次為持平", () => {
  expect(rankChange({ ...player, rank: 6 }, prior)).toEqual({ kind: "same" });
});

test("前一期榜上無名時為新上榜", () => {
  expect(rankChange({ ...player, name: "Cooper Flagg" }, prior)).toEqual({ kind: "new" });
});

test("首期沒有比較基準", () => {
  expect(rankChange(player, undefined)).toEqual({ kind: "first" });
});

test("走勢保留未上榜的期別，摘要只計上榜的期別", () => {
  const ranks = rankHistory([prior, { ...prior, rankings: [] }, { ...prior, rankings: [player] }], player.name);
  expect(ranks).toEqual([6, null, 4]);
  expect(rankSummary(ranks)).toEqual({ best: 4, appearances: 2 });
  expect(rankSummary([null])).toEqual({ best: null, appearances: 0 });
});
