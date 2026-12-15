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

  test("不比高低：沒有領先者，長條照常畫", () => {
    const r = compareStat(33, 30.3, "none");
    expect(r.leader).toBeNull();
    expect(r.leftRatio).toBe(1);
    expect(r.rightRatio).toBeCloseTo(30.3 / 33, 10);
  });

  test("平手：沒有領先者，兩邊長條都是 1", () => {
    expect(compareStat(7.2, 7.2, "higher")).toEqual({ leader: null, leftRatio: 1, rightRatio: 1 });
    expect(compareStat(7.2, 7.2, "lower")).toEqual({ leader: null, leftRatio: 1, rightRatio: 1 });
  });

  test("其中一方沒有值：不畫長條、不標領先", () => {
    const none = { leader: null, leftRatio: null, rightRatio: null };
    expect(compareStat(null, 25.7, "higher")).toEqual(none);
    expect(compareStat(26.7, null, "lower")).toEqual(none);
  });
});
