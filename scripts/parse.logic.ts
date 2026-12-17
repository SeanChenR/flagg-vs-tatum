// 從 Basketball Reference 球員頁與例行賽逐場頁取出數據。
import type { Game, StatValues } from "../src/data/types";

function fields(row: string) {
  const values = new Map<string, string>();
  for (const [, key, content] of row.matchAll(/<td\b[^>]*data-stat="([^"]+)"[^>]*>(.*?)<\/td>/gs)) {
    values.set(key, content.replace(/<[^>]+>/g, "").trim());
  }
  return (key: string) => {
    const value = values.get(key);
    if (!value || !Number.isFinite(Number(value))) throw new Error(`Invalid ${key}`);
    return Number(value);
  };
}

export function parseSeason(html: string, season: string): StatValues {
  const year = Number(season.slice(0, 4)) + 1;
  const rows = [...html.matchAll(/<tr id="(per_game_stats|advanced)\.(\d+)"[^>]*>(.*?)<\/tr>/gs)];
  const n = fields(rows.filter(row => Number(row[2]) === year).map(row => row[3]).join(""));
  return {
    g: n("games"), mp: n("mp_per_g"), pts: n("pts_per_g"), trb: n("trb_per_g"),
    ast: n("ast_per_g"), stl: n("stl_per_g"), blk: n("blk_per_g"), tov: n("tov_per_g"),
    fgPct: n("fg_pct"), threePct: n("fg3_pct"), ftPct: n("ft_pct"), efgPct: n("efg_pct"),
    per: n("per"), tsPct: n("ts_pct"), usgPct: n("usg_pct"), astPct: n("ast_pct"),
    trbPct: n("trb_pct"), ws: n("ws"), ws48: n("ws_per_48"), obpm: n("obpm"),
    dbpm: n("dbpm"), bpm: n("bpm"), vorp: n("vorp"),
  };
}

export function parseGameLog(html: string): Game[] {
  throw new Error("not implemented");
}
