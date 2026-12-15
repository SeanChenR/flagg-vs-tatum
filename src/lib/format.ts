// 把數值依 StatDef.format 轉成顯示字串；null 顯示「—」
import type { StatDef } from "../data/types";

export function formatStat(value: number | null, format: StatDef["format"]): string {
  if (value === null) return "—";
  if (format === "int") return String(value);
  if (format === "dec1") return value.toFixed(1);
  // 三位小數的比例，沿用籃球慣例省略前面的 0（.595）
  return value.toFixed(3).replace(/^(-?)0\./, "$1.");
}
