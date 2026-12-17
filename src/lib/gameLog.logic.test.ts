// 戰績與場均只計入實際出賽。
import { expect, test } from "bun:test";
import type { Game } from "../data/types";
import { record, averages } from "./gameLog.logic";

const win: Game = {
  date: "2026-10-20", opponent: "BOS", away: false, teamScore: 101, opponentScore: 97,
  stats: { mp: "12:34", pts: 9, trb: 2, ast: 5, stl: 1, blk: 1, tov: 2,
    fg: [4, 8], three: [1, 2], ft: [0, 0], plusMinus: 3 },
};
const games: Game[] = [
  win, { ...win, stats: null },
  { ...win, teamScore: 90, stats: { ...win.stats!, pts: 12, trb: 6, ast: 1 } },
];

test("出賽戰績排除缺席的勝場", () => {
  expect(record(games)).toEqual({ wins: 1, losses: 1 });
});

test("場均得分、籃板、助攻的分母不包含未出賽", () => {
  expect(averages(games)).toEqual({ pts: 10.5, trb: 4, ast: 3 });
});
