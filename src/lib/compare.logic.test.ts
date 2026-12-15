// compareStat 的規則測試
import { describe, expect, test } from "bun:test";
import { compareStat } from "./compare.logic";

describe("compareStat", () => {
  test("越高越好：數字大的領先，長條以較大的正值為 1", () => {
    const r = compareStat(20, 10, "higher");
    expect(r).toEqual({ leader: "left", leftRatio: 1, rightRatio: 0.5 });
  });

  test("越低越好：數字小的領先", () => {
    const r = compareStat(3.4, 3.2, "lower");
    expect(r.leader).toBe("right");
    expect(r.leftRatio).toBe(1);
    expect(r.rightRatio).toBeCloseTo(3.2 / 3.4, 10);
  });
});
