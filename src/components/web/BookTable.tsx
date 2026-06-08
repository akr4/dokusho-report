import type { Book, Genre } from "../../data/books";
import { GENRE_COLORS, MONTHS } from "../../data/books";

type Props = {
  books: Book[];
};

export function BookTable({ books }: Props) {
  return (
    <div style={{
      background: "#ffffff",
      borderRadius: 8,
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      overflow: "hidden",
    }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: "#6366f1", color: "#fff" }}>
            <th style={th}>#</th>
            <th style={{ ...th, textAlign: "left" }}>タイトル</th>
            <th style={{ ...th, textAlign: "left" }}>著者</th>
            <th style={th}>ジャンル</th>
            <th style={th}>ページ</th>
            <th style={th}>月</th>
            <th style={th}>評価</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b, i) => (
            <tr key={i} style={{ background: i % 2 === 1 ? "#f8fafc" : "#fff" }}>
              <td style={{ ...td, color: "#94a3b8", textAlign: "center" }}>{i + 1}</td>
              <td style={td}>{b.title}</td>
              <td style={{ ...td, color: "#64748b" }}>{b.author}</td>
              <td style={{ ...td, textAlign: "center" }}>
                <span style={{
                  fontSize: 11,
                  padding: "2px 8px",
                  borderRadius: 4,
                  color: "#fff",
                  backgroundColor: GENRE_COLORS[b.genre as Genre],
                }}>
                  {b.genre}
                </span>
              </td>
              <td style={{ ...td, textAlign: "right" }}>{b.pages}</td>
              <td style={{ ...td, textAlign: "center" }}>{MONTHS[b.month - 1]}</td>
              <td style={{ ...td, textAlign: "center", color: "#f59e0b" }}>
                {"★".repeat(b.rating)}{"☆".repeat(5 - b.rating)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th: React.CSSProperties = {
  padding: "8px 10px",
  fontWeight: 600,
  fontSize: 12,
  textAlign: "center",
};

const td: React.CSSProperties = {
  padding: "6px 10px",
  borderBottom: "1px solid #f1f5f9",
};
