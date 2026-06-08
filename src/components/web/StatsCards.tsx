type Props = {
  totalBooks: number;
  totalPages: number;
  avgRating: string;
  bestMonth: string;
};

const cardStyle: React.CSSProperties = {
  background: "#ffffff",
  borderRadius: 8,
  padding: "16px 20px",
  textAlign: "center",
  flex: 1,
  minWidth: 120,
  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
};

const numberStyle: React.CSSProperties = {
  fontSize: 28,
  fontWeight: 700,
  color: "#6366f1",
  margin: 0,
};

const labelStyle: React.CSSProperties = {
  fontSize: 12,
  color: "#94a3b8",
  marginTop: 2,
};

export function StatsCards({ totalBooks, totalPages, avgRating, bestMonth }: Props) {
  const items = [
    { value: totalBooks, label: "冊数" },
    { value: totalPages.toLocaleString(), label: "ページ数" },
    { value: avgRating, label: "平均評価" },
    { value: bestMonth, label: "最多月" },
  ];

  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {items.map((item) => (
        <div key={item.label} style={cardStyle}>
          <p style={numberStyle}>{item.value}</p>
          <p style={labelStyle}>{item.label}</p>
        </div>
      ))}
    </div>
  );
}
