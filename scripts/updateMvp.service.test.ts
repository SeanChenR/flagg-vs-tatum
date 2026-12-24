// 在抓取與寫入邊界換成記憶體資料，確認失敗不會覆蓋原檔。
import { expect, test } from "bun:test";
import type { MvpFile } from "../src/data/mvp";
import { updateMvp } from "./updateMvp.service";

const index = '<a href="/news/kia-mvp-ladder-nov-6-2026"></a><a href="/news/kia-mvp-ladder-nov-13-2026"></a>';
const article = Array.from({ length: 15 }, (_, i) => `<p><strong>${i+1}. Player ${i}, Team</strong></p>`).join("");
const current: MvpFile = {
  season: "2026-27", updatedAt: "2026-11-01",
  source: { name: "NBA", url: "https://www.nba.com/news/category/test", author: "Author" },
  editions: [],
};

test("補齊期別後只抓彙整頁，不更新檔案", async () => {
  const calls: string[] = [];
  const writes: MvpFile[] = [];
  const fetchHtml = async (url: string) => {
    calls.push(url);
    return url === current.source.url ? index : article;
  };
  const write = async (data: MvpFile) => { writes.push(data); };
  await updateMvp(current, "2026-11-14", fetchHtml, write);
  await updateMvp(writes[0], "2026-11-15", fetchHtml, write);
  expect(calls).toEqual([current.source.url, "https://www.nba.com/news/kia-mvp-ladder-nov-6-2026",
    "https://www.nba.com/news/kia-mvp-ladder-nov-13-2026", current.source.url]);
  expect(writes).toHaveLength(1);
  expect(writes[0].editions).toHaveLength(2);
  expect(writes[0].updatedAt).toBe("2026-11-14");
});

for (const [reason, response] of [
  ["連線失敗", null],
  ["名次不足", "<p>1. Player, Team</p>"],
  ["上期兩筆不符", article.replace("1. Player 0, Team</strong>", "1. Player 0, Team</strong></p><p>Last week: 5") + "<p>Last week: 1</p>"],
] as const) {
  test(`第二期${reason}時整批不寫檔`, async () => {
    let written = false;
    const fetchHtml = async (url: string) => {
      if (url === current.source.url) return index;
      if (url.includes("nov-6")) return article;
      if (!response) throw new Error("HTTP 403");
      return response;
    };
    await expect(updateMvp(current, "2026-11-14", fetchHtml, async () => { written = true; })).rejects.toThrow();
    expect(written).toBe(false);
    expect(current.editions).toHaveLength(0);
  });
}

test("單筆不符印出期別、姓名、兩個名次並繼續寫入", async () => {
  const messages: string[] = [];
  const writes: MvpFile[] = [];
  const fetchHtml = async (url: string) => url === current.source.url ? index : article + "<p>Last week: 1</p>";
  await updateMvp(current, "2026-11-14", fetchHtml, async data => { writes.push(data); },
    (message: string) => messages.push(message));
  expect(messages).toEqual(["2026-11-13 Player 14: Last week 1, actual 15"]);
  expect(writes).toHaveLength(1);
});
