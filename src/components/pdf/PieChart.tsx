import { Svg, Path, Text, Rect, G } from "@react-pdf/renderer";
import "../../fonts";

const FONT = "NotoSansJP";

type Slice = {
  label: string;
  value: number;
  color: string;
};

type Props = {
  data: Slice[];
  size?: number;
  title?: string;
};

function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export function PieChart({ data, size = 200, title }: Props) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 10;
  const legendX = size + 10;
  const fullWidth = size + 160;
  const fullHeight = title ? size + 24 : size;
  const offsetY = title ? 24 : 0;

  let currentAngle = 0;
  const arcs = data.map((d) => {
    const angle = (d.value / total) * 360;
    const startAngle = currentAngle;
    currentAngle += angle;
    return { ...d, startAngle, endAngle: currentAngle };
  });

  return (
    <Svg
      width={fullWidth}
      height={fullHeight}
      viewBox={`0 0 ${fullWidth} ${fullHeight}`}
    >
      {title && (
        <Text
          x={cx}
          y={16}
          fill="#1e293b"
          fontSize={12}
          fontFamily={FONT}
          textAnchor="middle"
        >
          {title}
        </Text>
      )}

      {arcs.map((arc, i) => (
        <Path
          key={i}
          d={describeArc(cx, cy + offsetY, r, arc.startAngle, arc.endAngle)}
          fill={arc.color}
        />
      ))}

      {data.map((d, i) => {
        const y = offsetY + 20 + i * 22;
        const pct = Math.round((d.value / total) * 100);
        return (
          <G key={i}>
            <Rect
              x={legendX}
              y={y - 8}
              width={12}
              height={12}
              fill={d.color}
              rx={2}
            />
            <Text
              x={legendX + 18}
              y={y + 2}
              fill="#334155"
              fontSize={9}
              fontFamily={FONT}
            >
              {`${d.label} ${d.value}冊 (${pct}%)`}
            </Text>
          </G>
        );
      })}
    </Svg>
  );
}
