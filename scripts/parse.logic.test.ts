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

function log(...rows: string[]) {
  return `<table id="player_game_log_reg"><tbody>${rows.map(r => `<tr>${r}</tr>`).join("")}</tbody></table>`;
}
const away = cells({
  date: "<a>2026-10-21</a>", game_location: "@", opp_name_abbr: "HOU",
  game_result: "L, 110-128", mp: "32:56", pts: 29, trb: 5, ast: 2, stl: 3, blk: 1,
  tov: 4, fg: 10, fga: 17, fg3: 0, fg3a: 0, fg3_pct: "", ft: 9, fta: 12, plus_minus: -6,
});

test("逐場保留客場輸球與零出手，忽略空命中率", () => {
  expect(parseGameLog(log(away))).toEqual([{
    date: "2026-10-21", opponent: "HOU", away: true, teamScore: 110, opponentScore: 128,
    stats: { mp: "32:56", pts: 29, trb: 5, ast: 2, stl: 3, blk: 1, tov: 4,
      fg: [10, 17], three: [0, 0], ft: [9, 12], plusMinus: -6 },
  }]);
});

test("逐場缺少必要的正負值欄位時丟錯", () => {
  const missing = away.replace(cells({ plus_minus: -6 }), "");
  expect(() => parseGameLog(log(missing))).toThrow("plus_minus");
});

test("延長賽保留兩隊最終比分", () => {
  const overtime = away.replace("L, 110-128", "W, 125-124 (OT)");
  expect(parseGameLog(log(overtime))[0]).toMatchObject({ teamScore: 125, opponentScore: 124 });
});

const inactive = cells({ date: "2026-11-04", game_location: " ", opp_name_abbr: "MIL",
  game_result: "W, 109-102", is_starter: "Inactive" });

test("跳過重複表頭並保留前後兩場的順序", () => {
  const html = log(away, inactive).replace("</tr><tr>", '</tr><tr class="thead"><th>日期</th></tr><tr>');
  expect(parseGameLog(html).map(game => game.date)).toEqual(["2026-10-21", "2026-11-04"]);
});

test("無法辨識的未出賽標記不能當作正常未出賽", () => {
  expect(() => parseGameLog(log(inactive.replace("Inactive", "Suspended")))).toThrow();
});

test("未出賽仍保留主場戰果", () => {
  expect(parseGameLog(log(away, inactive))[1]).toEqual({
    date: "2026-11-04", opponent: "MIL", away: false, teamScore: 109, opponentScore: 102, stats: null,
  });
});

test("賽季三分命中率有欄位但無值時保留 null", () => {
  expect(parseSeason(season.replace(".343", ""), "2026-27").threePct).toBeNull();
});
