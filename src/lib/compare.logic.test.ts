// compareStat 的規則測試
import { describe, expect, test } from "bun:test";
import { compareStat } from "./compare.logic";

describe("compareStat", () => {
  test("越高越好：數字大的領先，長條以較大的正值為 1", () => {
    const r = compareStat(20, 10, "higher");
    expect(r).toEqual({ leader: "left", leftRatio: 1, rightRatio: 0.5 });
  });
});
