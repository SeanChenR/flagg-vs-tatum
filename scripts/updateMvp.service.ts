// 只抓尚未收錄的期別，全部核對通過後才寫檔。
import type { MvpFile } from "../src/data/mvp";

export async function updateMvp(
  current: Omit<MvpFile, "updatedAt">,
  updatedAt: string,
  fetchHtml: (url: string) => Promise<string>,
  writeFile: (data: MvpFile) => Promise<void>,
): Promise<void> {
  throw new Error("not implemented");
}
