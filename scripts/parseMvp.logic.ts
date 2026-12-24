// 解析 NBA 彙整頁與單期文章，核對上週名次後只保存本期排名。
import type { Issue, Ranking } from "../src/data/mvp";

type LastWeek = Map<string, number | null>;

const months = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

export function parseMvpIndex(html: string, season: string): Issue[] {
  const start = Number(season.slice(0, 4));
  const issues = new Map<string, Issue>();
  const links = /href=["'](?:https:\/\/www\.nba\.com)?(\/news\/kia-mvp-ladder-([^\s/"'?#-]+)-(\d{1,2})-(\d{4}))\/?["']/g;
  for (const [, path, month, day, year] of html.matchAll(links)) {
    const index = months.findIndex(name => month === name || month === name.slice(0, 3));
    if (index < 0) throw new Error(`Unknown month in ${path}`);
    const date = new Date(Date.UTC(Number(year), index, Number(day))).toISOString().slice(0, 10);
    if (date >= start + "-10-01" && date < (start + 1) + "-05-01") {
      issues.set(date, { date, url: "https://www.nba.com" + path });
    }
  }
  return [...issues.values()].sort((a, b) => a.date.localeCompare(b.date));
}

export function parseMvpArticle(text: string): { rankings: Ranking[]; lastWeek: LastWeek } {
  const rankings: Ranking[] = [];
  const lastWeek: LastWeek = new Map();
  for (const line of text.split(/[\n;]+/)) {
    const entry = line.trim().match(/^(\d+)\.\s+([^,]+),\s*(.+?)\.?$/);
    if (entry) {
      rankings.push({ rank: Number(entry[1]), name: entry[2].trim(), team: entry[3] });
    }
    const prior = line.match(/Last week:\s*(?:No\.\s*)?(\d+|Not ranked)/i);
    if (prior) {
      lastWeek.set(rankings.at(-1)!.name, /^\d/.test(prior[1]) ? Number(prior[1]) : null);
    }
  }
  if (rankings.length !== 15) throw new Error(`Expected 15 rankings, got ${rankings.length}`);
  if (rankings.some((entry, i) => entry.rank !== i + 1)) throw new Error("Invalid rank sequence");
  return { rankings, lastWeek };
}

export function verifyLastWeek(lastWeek: LastWeek, previous: Ranking[]): string | undefined {
  let warning: string | undefined;
  for (const [name, rank] of lastWeek) {
    const actual = previous.find(row => row.name === name)?.rank ?? null;
    if (actual === rank) continue;
    const message = `${name}: Last week ${rank ?? "Not ranked"}, actual ${actual ?? "Not ranked"}`;
    if (warning) throw new Error(`${warning}\n${message}`);
    warning = message;
  }
  return warning;
}
