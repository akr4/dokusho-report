type Props = {
  data: number[];
  labels: string[];
  color?: string;
  title?: string;
};

export function WebBarChart({ data, labels, color = "#6366f1", title }: Props) {
  const max = Math.max(...data, 1);

  return (
    <div style={{
      background: "#ffffff",
      borderRadius: 8,
      padding: 20,
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    }}>
      {title && (
        <p style={{ fontSize: 14, fontWeight: 600, color: "#1e293b", margin: "0 0 12px" }}>
          {title}
        </p>
      )}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 140 }}>
        {data.map((val, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            {val > 0 && (
              <span style={{ fontSize: 10, color: "#64748b" }}>{val}</span>
            )}
            <div
              style={{
                width: "70%",
                height: max > 0 ? (val / max) * 120 : 0,
                backgroundColor: color,
                borderRadius: "3px 3px 0 0",
                minHeight: val > 0 ? 4 : 0,
                transition: "height 0.3s ease",
              }}
            />
            <span style={{ fontSize: 10, color: "#94a3b8" }}>{labels[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
