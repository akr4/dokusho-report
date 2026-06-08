export type Book = {
  title: string;
  author: string;
  genre: Genre;
  pages: number;
  month: number;
  rating: number;
};

export type Genre =
  | "小説"
  | "SF"
  | "ミステリー"
  | "ノンフィクション"
  | "技術書"
  | "エッセイ";

export const books: Book[] = [
  { title: "コンビニ人間", author: "村田沙耶香", genre: "小説", pages: 163, month: 1, rating: 4 },
  { title: "三体", author: "劉慈欣", genre: "SF", pages: 424, month: 1, rating: 5 },
  { title: "同志少女よ、敵を撃て", author: "逢坂冬馬", genre: "小説", pages: 488, month: 2, rating: 5 },
  { title: "ファスト&スロー", author: "ダニエル・カーネマン", genre: "ノンフィクション", pages: 584, month: 2, rating: 4 },
  { title: "容疑者Xの献身", author: "東野圭吾", genre: "ミステリー", pages: 394, month: 2, rating: 5 },
  { title: "プロジェクト・ヘイル・メアリー", author: "アンディ・ウィアー", genre: "SF", pages: 592, month: 3, rating: 5 },
  { title: "火車", author: "宮部みゆき", genre: "ミステリー", pages: 569, month: 3, rating: 4 },
  { title: "FACTFULNESS", author: "ハンス・ロスリング", genre: "ノンフィクション", pages: 400, month: 4, rating: 4 },
  { title: "1Q84 BOOK1", author: "村上春樹", genre: "小説", pages: 554, month: 4, rating: 4 },
  { title: "リファクタリング", author: "マーティン・ファウラー", genre: "技術書", pages: 448, month: 5, rating: 4 },
  { title: "三体II 黒暗森林", author: "劉慈欣", genre: "SF", pages: 672, month: 5, rating: 5 },
  { title: "1Q84 BOOK2", author: "村上春樹", genre: "小説", pages: 501, month: 5, rating: 4 },
  { title: "ぼくはイエローでホワイトで、ちょっとブルー", author: "ブレイディみかこ", genre: "エッセイ", pages: 256, month: 6, rating: 5 },
  { title: "告白", author: "湊かなえ", genre: "ミステリー", pages: 311, month: 6, rating: 4 },
  { title: "サピエンス全史", author: "ユヴァル・ノア・ハラリ", genre: "ノンフィクション", pages: 514, month: 7, rating: 5 },
  { title: "1Q84 BOOK3", author: "村上春樹", genre: "小説", pages: 602, month: 7, rating: 3 },
  { title: "プログラマー脳", author: "フェリエンヌ・ヘルマンス", genre: "技術書", pages: 288, month: 8, rating: 4 },
  { title: "流浪地球", author: "劉慈欣", genre: "SF", pages: 352, month: 8, rating: 4 },
  { title: "ナミヤ雑貨店の奇蹟", author: "東野圭吾", genre: "小説", pages: 413, month: 9, rating: 4 },
  { title: "嫌われる勇気", author: "岸見一郎", genre: "ノンフィクション", pages: 296, month: 9, rating: 4 },
  { title: "殺戮にいたる病", author: "我孫子武丸", genre: "ミステリー", pages: 340, month: 10, rating: 4 },
  { title: "三体III 死神永生", author: "劉慈欣", genre: "SF", pages: 736, month: 10, rating: 5 },
  { title: "思考の整理学", author: "外山滋比古", genre: "エッセイ", pages: 232, month: 11, rating: 3 },
  { title: "Clean Code", author: "ロバート・C・マーティン", genre: "技術書", pages: 464, month: 11, rating: 4 },
  { title: "夜は短し歩けよ乙女", author: "森見登美彦", genre: "小説", pages: 328, month: 12, rating: 5 },
  { title: "暇と退屈の倫理学", author: "國分功一郎", genre: "エッセイ", pages: 432, month: 12, rating: 4 },
];

export const GENRE_COLORS: Record<Genre, string> = {
  小説: "#6366f1",
  SF: "#f43f5e",
  ミステリー: "#f59e0b",
  ノンフィクション: "#10b981",
  技術書: "#3b82f6",
  エッセイ: "#a855f7",
};

export const MONTHS = [
  "1月", "2月", "3月", "4月", "5月", "6月",
  "7月", "8月", "9月", "10月", "11月", "12月",
];

export function booksPerMonth(data: Book[]): number[] {
  return MONTHS.map((_, i) => data.filter((b) => b.month === i + 1).length);
}

export function pagesPerMonth(data: Book[]): number[] {
  return MONTHS.map((_, i) =>
    data.filter((b) => b.month === i + 1).reduce((sum, b) => sum + b.pages, 0)
  );
}

export function genreCounts(data: Book[]): { genre: Genre; count: number }[] {
  const map = new Map<Genre, number>();
  for (const b of data) {
    map.set(b.genre, (map.get(b.genre) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([genre, count]) => ({ genre, count }))
    .sort((a, b) => b.count - a.count);
}
