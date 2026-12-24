// 只抓尚未收錄的期別，全部核對通過後才寫檔。
import type { MvpFile } from "../src/data/mvp";
import { parseMvpArticle, parseMvpIndex, verifyLastWeek } from "./parseMvp.logic";

function articleText(html: string): string {
  return html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<\/?(?:p|h[1-6]|li|br|div)\b[^>]*>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&#8217;|&rsquo;/g, "’")
    .replace(/&#039;|&apos;/g, "'");
}

export async function updateMvp(
  current: Omit<MvpFile, "updatedAt">,
  updatedAt: string,
  fetchHtml: (url: string) => Promise<string>,
  writeFile: (data: MvpFile) => Promise<void>,
  warn: (message: string) => void = console.warn,
): Promise<void> {
  const index = await fetchHtml(current.source.url);
  const issues = parseMvpIndex(index, current.season);
  if (!issues.length) throw new Error("No MVP issues found");
  const editions = [...current.editions];
  for (const issue of issues) {
    if (editions.some(entry => entry.date === issue.date)) continue;
    const { rankings, lastWeek } = parseMvpArticle(articleText(await fetchHtml(issue.url)));
    const previous = editions.findLast(entry => entry.date < issue.date);
    if (previous) {
      const warning = verifyLastWeek(lastWeek, previous.rankings);
      if (warning) warn(`${issue.date} ${warning}`);
    }
    editions.push({ ...issue, rankings });
    editions.sort((a, b) => a.date.localeCompare(b.date));
  }
  if (editions.length > current.editions.length) await writeFile({ ...current, updatedAt, editions });
}
