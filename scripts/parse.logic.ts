// 從 Basketball Reference 球員頁與例行賽逐場頁取出數據。
import type { Game, StatValues } from "../src/data/types";

function fields(row: string) {
  const values = new Map<string, string>();
  for (const [, key, content] of row.matchAll(/<td\b[^>]*data-stat="([^"]+)"[^>]*>(.*?)<\/td>/gs)) {
    values.set(key, content.replace(/<[^>]+>/g, "").trim());
  }
  const n = (key: string) => {
    const value = values.get(key);
    if (!value || !Number.isFinite(Number(value))) throw new Error(`Invalid ${key}`);
    return Number(value);
  };
  function text(key: string) {
    const value = values.get(key);
    if (value === undefined) throw new Error(`Missing ${key}`);
    return value;
  }
  return { n, text, status: values.get("is_starter") };
}

export function parseSeason(html: string, season: string): StatValues {
  const year = Number(season.slice(0, 4)) + 1;
  const rows = [...html.matchAll(/<tr id="(per_game_stats|advanced)\.(\d+)"[^>]*>(.*?)<\/tr>/gs)];
  const { n, text } = fields(rows.filter(row => Number(row[2]) === year).map(row => row[3]).join(""));
  const rate = (key: string) => text(key) === "" ? null : n(key);
  return {
    g: n("games"), mp: n("mp_per_g"), pts: n("pts_per_g"), trb: n("trb_per_g"),
    ast: n("ast_per_g"), stl: n("stl_per_g"), blk: n("blk_per_g"), tov: n("tov_per_g"),
    fgPct: rate("fg_pct"), threePct: rate("fg3_pct"), ftPct: rate("ft_pct"), efgPct: rate("efg_pct"),
    per: n("per"), tsPct: rate("ts_pct"), usgPct: n("usg_pct"), astPct: n("ast_pct"),
    trbPct: n("trb_pct"), ws: n("ws"), ws48: n("ws_per_48"), obpm: n("obpm"),
    dbpm: n("dbpm"), bpm: n("bpm"), vorp: n("vorp"),
  };
}

export function parseGameLog(html: string): Game[] {
  const table = html.match(/<table\b[^>]*id="player_game_log_reg"[^>]*>(.*?)<\/table>/s)?.[1];
  const body = table?.match(/<tbody>(.*?)<\/tbody>/s)?.[1] ?? "";
  const rows = [...body.matchAll(/<tr\b([^>]*)>(.*?)<\/tr>/gs)].filter(row => !row[1].includes('class="thead"'));
  if (!rows.length) throw new Error("Missing game log");
  return rows.map(([, , row]) => {
    const { n, text, status } = fields(row);
    const score = text("game_result").match(/^[WL], (\d+)-(\d+)(?: \(\d*OT\))?$/);
    if (!score) throw new Error("Invalid game_result");
    const date = text("date");
    const opponent = text("opp_name_abbr");
    const location = text("game_location");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !opponent || !["", "@"].includes(location)) {
      throw new Error("Invalid game");
    }
    const game = {
      date, opponent, away: location === "@", teamScore: Number(score[1]), opponentScore: Number(score[2]),
    };
    if (status && /^(Inactive|Did Not Play|Did Not Dress|Not With Team|Player Suspended)$/i.test(status)) {
      return { ...game, stats: null };
    }
    const mp = text("mp");
    if (!/^\d+:[0-5]\d$/.test(mp)) throw new Error("Invalid mp");
    return {
      ...game,
      stats: {
        mp, pts: n("pts"), trb: n("trb"), ast: n("ast"), stl: n("stl"), blk: n("blk"), tov: n("tov"),
        fg: [n("fg"), n("fga")], three: [n("fg3"), n("fg3a")], ft: [n("ft"), n("fta")],
        plusMinus: n("plus_minus"),
      },
    };
  });
}
