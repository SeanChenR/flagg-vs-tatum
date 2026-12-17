// 只計算球員實際上場的比賽。
import type { Game } from "../data/types";

export function record(games: Game[]): { wins: number; losses: number } {
  throw new Error("not implemented");
}

export function averages(games: Game[]): { pts: number; trb: number; ast: number } | null {
  throw new Error("not implemented");
}
