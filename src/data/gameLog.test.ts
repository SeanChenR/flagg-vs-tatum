// 每次更新後用逐場數據交叉檢查兩份資料。
import { expect, test } from "bun:test";
import { averages, record } from "../lib/gameLog.logic";
import type { GameLogFile } from "./types";
import gameLog from "./gameLog.json";
import stats from "./stats.json";

for (const side of ["left", "right"] as const) {
  const player = stats.players[side];
  test(`${player.name} 出賽數和三項場均符合賽季頁`, () => {
    const games = (gameLog as GameLogFile).players[side];
    const { wins, losses } = record(games);
    expect(wins + losses).toBe(player.stats.g);
    const mean = averages(games);
    for (const key of ["pts", "trb", "ast"] as const) {
      expect(Math.abs(mean![key] - player.stats[key])).toBeLessThanOrEqual(0.05000001);
    }
  });
}
