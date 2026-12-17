// 手動更新入口，使用台灣日期，兩次連線之間至少間隔四秒。
import stats from "../src/data/stats.json";
import type { StatsFile, GameLogFile } from "../src/data/types";
import { update } from "./update.service";

let requested = false;
async function fetchHtml(url: string): Promise<string> {
  if (requested) await Bun.sleep(4000);
  requested = true;
  console.log(new Date().toISOString(), url);
  const response = await fetch(url, { redirect: "error" });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.text();
}

async function writeFiles(stats: StatsFile, gameLog: GameLogFile): Promise<void> {
  await Bun.write("src/data/stats.json", JSON.stringify(stats, null, 2) + "\n");
  await Bun.write("src/data/gameLog.json", JSON.stringify(gameLog, null, 2) + "\n");
}

const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" });
await update(stats, today, fetchHtml, writeFiles);
