// 數據檔與每項數據定義的型別

/** 23 項數據的 key（D4）。 */
export type StatKey =
  | "g" | "mp" | "pts" | "trb" | "ast" | "stl" | "blk" | "tov" | "fgPct" | "threePct" | "ftPct"
  | "per" | "tsPct" | "efgPct" | "usgPct" | "astPct" | "trbPct" | "ws" | "ws48" | "obpm" | "dbpm" | "bpm" | "vorp";

/** 哪一方算領先：越高好、越低好、不比高低（D5）。 */
export type Direction = "higher" | "lower" | "none";

/** 一項數據的定義：頁面上的名稱、解釋和比較方向都從這裡來。 */
export interface StatDef {
  key: StatKey;
  group: "traditional" | "advanced";
  /** 繁中名稱，例如「真實命中率」 */
  label: string;
  /** 英文縮寫，例如 "TS%"；傳統數據可沒有 */
  abbr?: string;
  /** 繁中解釋：量什麼、怎麼看高低（進階數據必填） */
  explain?: string;
  direction: Direction;
  /** 顯示格式：整數、一位小數、三位小數的比例（.595） */
  format: "int" | "dec1" | "ratio3";
}

/** 球員的數值；沒有值是 null（D6），不可用 0 代替。 */
export type StatValues = Record<StatKey, number | null>;

export interface Player {
  name: string;
  nameZh: string;
  team: string;
  teamAbbr: string;
  /** NBA 官方 CDN 的網址（規則 3） */
  photoUrl: string;
  teamLogoUrl: string;
  /** 隊色，頁面主題會再依深淺色調整 */
  teamColor: string;
  stats: StatValues;
}

/** src/data/stats.json 的格式 */
export interface StatsFile {
  season: string;
  /** ISO 日期，例如 "2026-12-16" */
  updatedAt: string;
  source: { name: string; url: string };
  /** 左邊 Tatum、右邊 Flagg */
  players: { left: Player; right: Player };
}
