// 把數值依 StatDef.format 轉成顯示字串；null 顯示「—」
import type { StatDef } from "../data/types";

export function formatStat(value: number | null, format: StatDef["format"]): string {
  throw new Error("not implemented");
}
