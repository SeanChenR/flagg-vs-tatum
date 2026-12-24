// 解析 NBA 彙整頁與單期文章，核對上週名次後只保存本期排名。
import type { Issue, Ranking } from "../src/data/mvp";

type LastWeek = Map<string, number | null>;

export function parseMvpIndex(html: string, season: string): Issue[] {
  throw new Error("not implemented");
}

export function parseMvpArticle(text: string): { rankings: Ranking[]; lastWeek: LastWeek } {
  throw new Error("not implemented");
}

export function verifyLastWeek(lastWeek: LastWeek, previous: Ranking[]): void {
  throw new Error("not implemented");
}
