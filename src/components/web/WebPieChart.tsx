type Slice = {
  label: string;
  value: number;
  color: string;
};

type Props = {
  data: Slice[];
  title?: string;
};

function buildConicGradient(data: Slice[], total: number): string {
  const stops: string[] = [];
  let pct = 0;
  for (const d of data) {
    const next = pct + (d.value / total) * 100;
    stops.push(`${d.color} ${pct}% ${next}%`);
    pct = next;
  }
  return `conic-gradient(${stops.join(", ")})`;
}

export function WebPieChart({ data, title }: Props) {
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div style={{
      background: "#ffffff",
      borderRadius: 8,
      padding: 20,
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    }}>
      {title && (
        <p style={{ fontSize: 14, fontWeight: 600, color: "#1e293b", margin: "0 0 16px" }}>
          {title}
        </p>
      )}
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            background: total > 0 ? buildConicGradient(data, total) : "#e2e8f0",
            flexShrink: 0,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {data.map((d) => {
            const pct = total > 0 ? Math.round((d.value / total) * 100) : 0;
            return (
              <div key={d.label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                <div style={{
                  width: 12,
                  height: 12,
                  borderRadius: 2,
                  backgroundColor: d.color,
                  flexShrink: 0,
                }} />
                <span style={{ color: "#334155" }}>
                  {d.label} {d.value}冊 ({pct}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
