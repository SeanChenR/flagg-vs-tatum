// 比較規則：誰領先、兩邊長條的比例（純函式）
import type { Direction } from "../data/types";

export interface CompareResult {
  /** 領先的一方；平手、不比高低、任一方沒有值時是 null */
  leader: "left" | "right" | null;
  /** 兩邊長條長度，0 到 1；任一方沒有值時兩邊都是 null（不畫長條） */
  leftRatio: number | null;
  rightRatio: number | null;
}

/** 用法：const r = compareStat(tatum.stats.bpm, flagg.stats.bpm, def.direction) */
export function compareStat(left: number | null, right: number | null, direction: Direction): CompareResult {
  const max = Math.max(left ?? 0, right ?? 0);
  const ratio = (v: number) => (max > 0 && v > 0 ? v / max : 0);
  return {
    leader: direction === "none" || left === right ? null : ((left! > right!) === (direction === "higher")) ? "left" : "right",
    leftRatio: ratio(left!),
    rightRatio: ratio(right!),
  };
}
