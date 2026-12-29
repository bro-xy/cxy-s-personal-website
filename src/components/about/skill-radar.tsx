const dimensions = [
  { label: "软件测试", value: 92 },
  { label: "项目管理", value: 85 },
  { label: "统筹执行", value: 90 },
  { label: "内容运营", value: 82 },
  { label: "技术开发", value: 70 },
];

const SIZE = 560;
const CX = SIZE / 2;
const CY = SIZE / 2;
const R = 160;
const N = dimensions.length;
const RING_LEVELS = [0.25, 0.5, 0.75, 1];

function polar(r: number, angleDeg: number) {
  const a = (angleDeg * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const;
}

function pathFor(values: number[]) {
  return (
    values
      .map((v, i) => {
        const [x, y] = polar((R * v) / 100, -90 + (i * 360) / N);
        return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
      })
      .join(" ") + " Z"
  );
}

export function SkillRadar() {
  const fullPath = pathFor(dimensions.map((d) => d.value));
  const scores = dimensions.map(d => d.label + " " + d.value).join("，");

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className="ability-plot" role="img" aria-label={scores}
    >
      {RING_LEVELS.map((lv) => {
        const pts = dimensions
          .map((_, i) => {
            const [x, y] = polar(R * lv, -90 + (i * 360) / N);
            return `${x.toFixed(2)},${y.toFixed(2)}`;
          })
          .join(" ");
        return (
          <polygon
            key={lv}
            points={pts}
            fill="none"
            stroke="#10335530"
            strokeWidth="1"
          />
        );
      })}

      {dimensions.map((_, i) => {
        const [x, y] = polar(R, -90 + (i * 360) / N);
        return (
          <line
            key={i}
            x1={CX}
            y1={CY}
            x2={x}
            y2={y}
            stroke="#10335530"
            strokeWidth="1"
          />
        );
      })}

      <g className="radar-area">
        <path
          d={fullPath}
          fill="#277eaa30"
          stroke="#175988"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {dimensions.map((d, i) => {
          const [x, y] = polar((R * d.value) / 100, -90 + (i * 360) / N);
          return (
            <circle key={i} cx={x} cy={y} r="7" fill="#ffdc64" stroke="#103355" strokeWidth={2} />
          );
        })}
      </g>

      {dimensions.map((d, i) => {
        const [x, y] = [[280, 61], [495, 202], [411, 461], [149, 461], [65, 202]][i];
        return (
          <g key={`l-${i}`}>
            <text
              x={x}
              y={y - 8}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#103355"
              style={{ fontSize: 26, fontWeight: 600 }}
            >
              {d.label}
            </text>
            <text
              x={x}
              y={y + 24}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#175988"
              style={{ fontSize: 24, fontFamily: "var(--site-mono)" }}
            >
              {d.value}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
