// 每週 MVP 榜依日期由早到晚保存，名次從第一名開始。
export interface Ranking {
  rank: number;
  name: string;
  team: string;
}

export interface Issue {
  date: string;
  url: string;
}

export interface Edition extends Issue {
  rankings: Ranking[];
}

export interface MvpFile {
  season: string;
  updatedAt: string;
  source: { name: string; url: string; author: string };
  editions: Edition[];
}
