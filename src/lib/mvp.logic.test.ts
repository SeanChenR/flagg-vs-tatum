// 以相鄰週的名次驗證變化與整季摘要。
import { expect, test } from "bun:test";
import { rankChange, rankHistory, rankSummary } from "./mvp.logic";

const player = { name: "Jayson Tatum", team: "Boston Celtics", rank: 4 };
const prior = { date: "2026-11-06", url: "https://example.org", rankings: [{ ...player, rank: 6 }] };

test("上升兩名", () => {
  expect(rankChange(player, prior)).toEqual({ kind: "up", places: 2 });
});
