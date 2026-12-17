// 依序讀取兩位球員的賽季與逐場頁面，全部解析成功才交給寫檔端。
import type { StatsFile, GameLogFile } from "../src/data/types";

export async function update(
  current: StatsFile,
  fetchHtml: (url: string) => Promise<string>,
  writeFiles: (stats: StatsFile, gameLog: GameLogFile) => Promise<void>,
): Promise<void> {
  throw new Error("not implemented");
}
