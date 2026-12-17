// 只計算球員實際上場的比賽。
import type { Game } from "../data/types";

export function record(games: Game[]): { wins: number; losses: number } {
  const played = games.filter(game => game.stats);
  const wins = played.filter(game => game.teamScore > game.opponentScore).length;
  return { wins, losses: played.length - wins };
}

export function averages(games: Game[]): { pts: number; trb: number; ast: number } | null {
  throw new Error("not implemented");
}
