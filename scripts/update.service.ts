// 依序讀取兩位球員的賽季與逐場頁面，全部解析成功才交給寫檔端。
import type { StatsFile, GameLogFile, Player } from "../src/data/types";
import { parseSeason, parseGameLog } from "./parse.logic";

export async function update(
  current: StatsFile,
  updatedAt: string,
  fetchHtml: (url: string) => Promise<string>,
  writeFiles: (stats: StatsFile, gameLog: GameLogFile) => Promise<void>,
): Promise<void> {
  const { season, source } = current;
  const year = Number(season.slice(0, 4)) + 1;
  async function read(player: Player, path: string) {
    const base = new URL(`players/${path}`, source.url);
    const stats = parseSeason(await fetchHtml(`${base}.html`), season);
    const games = parseGameLog(await fetchHtml(`${base}/gamelog/${year}`));
    if (games.filter(game => game.stats).length !== stats.g) {
      throw new Error(`${player.name}: game count mismatch`);
    }
    return { player: { ...player, stats }, games };
  }

  const left = await read(current.players.left, "t/tatumja01");
  const right = await read(current.players.right, "f/flaggco01");
  await writeFiles(
    { ...current, updatedAt, players: { left: left.player, right: right.player } },
    { season, updatedAt, source, players: { left: left.games, right: right.games } },
  );
}
