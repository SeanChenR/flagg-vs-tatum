// formatStat 的顯示格式測試
import { expect, test } from "bun:test";
import { formatStat } from "./format";

test("格式化：整數、一位小數、省略前導 0 的比例、缺值", () => {
  expect(formatStat(23, "int")).toBe("23");
  expect(formatStat(35, "dec1")).toBe("35.0");
  expect(formatStat(-1.25, "dec1")).toBe("-1.3");
  expect(formatStat(0.595, "ratio3")).toBe(".595");
  expect(formatStat(0.2, "ratio3")).toBe(".200");
  expect(formatStat(-0.05, "ratio3")).toBe("-.050");
  expect(formatStat(null, "int")).toBe("—");
});
