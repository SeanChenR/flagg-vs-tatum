// 從每期榜單計算名次變化、個人走勢與賽季摘要。
import type { Edition, Ranking } from "../data/mvp";

export type RankChange =
  | { kind: "up" | "down"; places: number }
  | { kind: "same" | "new" | "first" };

export function rankChange(entry: Ranking, previous: Edition | undefined): RankChange {
  if (!previous) return { kind: "first" };
  const last = previous.rankings.find(row => row.name === entry.name);
  if (!last) return { kind: "new" };
  const diff = last.rank - entry.rank;
  if (!diff) return { kind: "same" };
  return { kind: diff > 0 ? "up" : "down", places: Math.abs(diff) };
}

export function rankHistory(editions: Edition[], name: string): (number | null)[] {
  throw new Error("not implemented");
}

export function rankSummary(ranks: (number | null)[]): { best: number | null; appearances: number } {
  throw new Error("not implemented");
}
