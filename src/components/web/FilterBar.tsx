import type { Genre } from "../../data/books";
import type { Filters } from "../../hooks/useReadingReport";

const GENRES: (Genre | "all")[] = [
  "all", "小説", "SF", "ミステリー", "ノンフィクション", "技術書", "エッセイ",
];

const GENRE_LABELS: Record<string, string> = { all: "すべて" };

type Props = {
  filters: Filters;
  onChange: (f: Filters) => void;
};

export function FilterBar({ filters, onChange }: Props) {
  return (
    <div style={{
      display: "flex",
      gap: 16,
      alignItems: "center",
      padding: "12px 16px",
      background: "#f8fafc",
      borderRadius: 8,
      flexWrap: "wrap",
    }}>
      <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14 }}>
        <span style={{ color: "#64748b", fontWeight: 500 }}>ジャンル</span>
        <select
          value={filters.genre}
          onChange={(e) => onChange({ ...filters, genre: e.target.value as Genre | "all" })}
          style={{
            padding: "4px 8px",
            borderRadius: 6,
            border: "1px solid #e2e8f0",
            fontSize: 14,
          }}
        >
          {GENRES.map((g) => (
            <option key={g} value={g}>{GENRE_LABELS[g] ?? g}</option>
          ))}
        </select>
      </label>

      <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14 }}>
        <span style={{ color: "#64748b", fontWeight: 500 }}>評価</span>
        <select
          value={filters.minRating}
          onChange={(e) => onChange({ ...filters, minRating: Number(e.target.value) })}
          style={{
            padding: "4px 8px",
            borderRadius: 6,
            border: "1px solid #e2e8f0",
            fontSize: 14,
          }}
        >
          {[1, 2, 3, 4, 5].map((r) => (
            <option key={r} value={r}>{"★".repeat(r)} 以上</option>
          ))}
        </select>
      </label>
    </div>
  );
}
