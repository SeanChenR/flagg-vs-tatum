// 手動更新入口，抓取與整批寫入都可以在測試中替換。
import stats from "../src/data/stats.json";
import type { StatsFile, GameLogFile } from "../src/data/types";
import { update } from "./update.service";

async function fetchHtml(url: string): Promise<string> {
  throw new Error("not implemented");
}

async function writeFiles(stats: StatsFile, gameLog: GameLogFile): Promise<void> {
  throw new Error("not implemented");
}

await update(stats, fetchHtml, writeFiles);
