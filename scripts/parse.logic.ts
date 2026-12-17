// 從 Basketball Reference 球員頁與例行賽逐場頁取出數據。
import type { Game, StatValues } from "../src/data/types";

export function parseSeason(html: string, season: string): StatValues {
  throw new Error("not implemented");
}

export function parseGameLog(html: string): Game[] {
  throw new Error("not implemented");
}
