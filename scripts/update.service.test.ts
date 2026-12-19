// 來源失敗時，不能把部分更新送到寫檔端。
import { rejects } from "node:assert/strict";
import { expect, test } from "bun:test";
import stats from "../src/data/stats.json";
import { update } from "./update.service";

test("來源缺少必要欄位時，不寫任何數據檔", async () => {
  const writes: unknown[] = [];
  await rejects(update(stats, "2026-12-18",
    async () => '<tr id="per_game_stats.2027"><td data-stat="games">24</td></tr>',
    async (...files) => { writes.push(files); },
  ), /mp_per_g/);
  expect(writes).toEqual([]);
});
