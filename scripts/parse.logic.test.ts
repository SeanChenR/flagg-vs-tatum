// 只保留來源表格中與解析有關的欄位。
import { expect, test } from "bun:test";
import { parseSeason, parseGameLog } from "./parse.logic";

function cells(values: Record<string, string | number>) {
  return Object.entries(values).map(([key, value]) => `<td data-stat="${key}">${value}</td>`).join("");
}

const season = `<tr id="per_game_stats.2026"><td>錯誤賽季</td></tr>
<tr id="per_game_stats.2027">${cells({
  games: 24, mp_per_g: 35.2, pts_per_g: 27.1, trb_per_g: 7.2, ast_per_g: 6.8,
  stl_per_g: 1, blk_per_g: 0.6, tov_per_g: 3.5, fg_pct: ".430", fg3_pct: ".343",
  ft_pct: ".835", efg_pct: ".503",
})}</tr>
<tr id="advanced.2027">${cells({
  per: 22.3, ts_pct: ".570", usg_pct: 33.3, ast_pct: 33.5, trb_pct: 11.2,
  ws: 3.4, ws_per_48: ".191", obpm: 5.5, dbpm: 1.1, bpm: 6.6, vorp: 1.8,
})}</tr>`;

test("只取指定賽季的傳統與進階數據", () => {
  expect(parseSeason(season, "2026-27")).toEqual({
    g: 24, mp: 35.2, pts: 27.1, trb: 7.2, ast: 6.8, stl: 1, blk: 0.6, tov: 3.5,
    fgPct: .430, threePct: .343, ftPct: .835, efgPct: .503, per: 22.3, tsPct: .570,
    usgPct: 33.3, astPct: 33.5, trbPct: 11.2, ws: 3.4, ws48: .191,
    obpm: 5.5, dbpm: 1.1, bpm: 6.6, vorp: 1.8,
  });
});

test("缺少必要數據時指出欄位", () => {
  expect(() => parseSeason(season.replace('data-stat="per"', ''), "2026-27")).toThrow("per");
});
