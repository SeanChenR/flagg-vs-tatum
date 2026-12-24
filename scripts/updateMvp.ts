// 手動更新本季 MVP 榜，每次請求至少間隔四秒。
import { rename } from "node:fs/promises";
import { season } from "../src/data/stats.json";
import { updateMvp } from "./updateMvp.service";

const path = "src/data/mvp.json";
const file = Bun.file(path);
const source = {
  name: "NBA.com · Kia MVP Ladder",
  url: "https://www.nba.com/news/category/kia-race-to-the-mvp-ladder",
  author: "Shaun Powell",
};
const current = await file.exists() ? await file.json() : { season, source, editions: [] };
let requested = false;
async function fetchHtml(url: string): Promise<string> {
  if (requested) await Bun.sleep(4000);
  requested = true;
  console.log(new Date().toISOString(), url);
  const response = await fetch(url, {
    redirect: "error",
    headers: { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36" },
  });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const html = await response.text();
  if (Bun.env.MVP_EVIDENCE) await Bun.write(`.scratch/evidence/${url.split("/").at(-1)}.html`, html);
  return html;
}

const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" });
await updateMvp(current, today, fetchHtml, async data => {
  await Bun.write(path + ".tmp", JSON.stringify(data, null, 2) + "\n");
  await rename(path + ".tmp", path);
});
