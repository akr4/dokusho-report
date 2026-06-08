import { Svg, Rect, Text, Line, G } from "@react-pdf/renderer";
import "../../fonts";

const FONT = "NotoSansJP";

type Props = {
  data: number[];
  labels: string[];
  width?: number;
  height?: number;
  barColor?: string;
  title?: string;
};

export function BarChart({
  data,
  labels,
  width = 500,
  height = 220,
  barColor = "#6366f1",
  title,
}: Props) {
  const padding = { top: title ? 30 : 10, right: 20, bottom: 30, left: 40 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;
  const max = Math.max(...data, 1);
  const barW = chartW / data.length;
  const gap = barW * 0.25;

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {title && (
        <Text
          x={width / 2}
          y={16}
          fill="#1e293b"
          fontSize={12}
          fontFamily={FONT}
          textAnchor="middle"
        >
          {title}
        </Text>
      )}

      <Line
        x1={padding.left}
        y1={padding.top}
        x2={padding.left}
        y2={padding.top + chartH}
        stroke="#cbd5e1"
        strokeWidth={1}
      />
      <Line
        x1={padding.left}
        y1={padding.top + chartH}
        x2={padding.left + chartW}
        y2={padding.top + chartH}
        stroke="#cbd5e1"
        strokeWidth={1}
      />

      {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
        const y = padding.top + chartH - chartH * ratio;
        const val = Math.round(max * ratio);
        return (
          <G key={ratio}>
            <Line
              x1={padding.left}
              y1={y}
              x2={padding.left + chartW}
              y2={y}
              stroke="#e2e8f0"
              strokeWidth={0.5}
            />
            <Text
              x={padding.left - 6}
              y={y + 3}
              fill="#94a3b8"
              fontSize={8}
              fontFamily={FONT}
              textAnchor="end"
            >
              {String(val)}
            </Text>
          </G>
        );
      })}

      {data.map((val, i) => {
        const barH = (val / max) * chartH;
        const x = padding.left + i * barW + gap / 2;
        const y = padding.top + chartH - barH;
        return (
          <G key={i}>
            <Rect
              x={x}
              y={y}
              width={barW - gap}
              height={barH}
              fill={barColor}
              rx={2}
            />
            {val > 0 && (
              <Text
                x={x + (barW - gap) / 2}
                y={y - 4}
                fill="#475569"
                fontSize={8}
                fontFamily={FONT}
                textAnchor="middle"
              >
                {String(val)}
              </Text>
            )}
            <Text
              x={x + (barW - gap) / 2}
              y={padding.top + chartH + 14}
              fill="#64748b"
              fontSize={7}
              fontFamily={FONT}
              textAnchor="middle"
            >
              {labels[i]}
            </Text>
          </G>
        );
      })}
    </Svg>
  );
}
