"use client";
import { BIRTH_CHART_DATA } from "@/lib/mock-data";

const PLANET_SYMBOLS: Record<string, string> = {
  Sun: "☉", Moon: "☽", Mercury: "☿", Venus: "♀", Mars: "♂",
  Jupiter: "♃", Saturn: "♄", Uranus: "♅", Neptune: "♆", Pluto: "♇",
};

const PLANET_COLORS: Record<string, string> = {
  Sun: "#ffd700", Moon: "#c8e6ff", Mercury: "#a0a0ff", Venus: "#ffb3de",
  Mars: "#ff6060", Jupiter: "#ffa040", Saturn: "#aac8a0", Uranus: "#00cfcf",
  Neptune: "#8080ff", Pluto: "#c080ff",
};

const HOUSE_ANGLES = Array.from({ length: 12 }, (_, i) => (i * 30 - 90) * (Math.PI / 180));

export default function BirthChartWheel({ size = 320 }: { size?: number }) {
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size / 2 - 8;
  const innerR = outerR * 0.7;
  const planetR = (outerR + innerR) / 2;
  const coreR = innerR * 0.65;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <radialGradient id="chartCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(96,48,255,0.25)" />
          <stop offset="100%" stopColor="rgba(10,0,40,0.8)" />
        </radialGradient>
        <radialGradient id="chartRing" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(96,48,255,0)" />
          <stop offset="100%" stopColor="rgba(96,48,255,0.08)" />
        </radialGradient>
      </defs>

      {/* Rings */}
      <circle cx={cx} cy={cy} r={outerR} fill="url(#chartRing)" stroke="rgba(160,100,255,0.3)" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={innerR} fill="url(#chartCore)" stroke="rgba(160,100,255,0.2)" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={coreR} fill="none" stroke="rgba(160,100,255,0.1)" strokeWidth="0.5" />

      {/* House dividers */}
      {HOUSE_ANGLES.map((angle, i) => (
        <g key={i}>
          <line
            x1={cx + coreR * Math.cos(angle)}
            y1={cy + coreR * Math.sin(angle)}
            x2={cx + outerR * Math.cos(angle)}
            y2={cy + outerR * Math.sin(angle)}
            stroke="rgba(160,100,255,0.2)"
            strokeWidth="0.5"
          />
          <text
            x={cx + (coreR * 0.7) * Math.cos(angle + Math.PI / 12)}
            y={cy + (coreR * 0.7) * Math.sin(angle + Math.PI / 12)}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="7"
            fill="rgba(160,100,255,0.5)"
          >
            {i + 1}
          </text>
        </g>
      ))}

      {/* Planets */}
      {BIRTH_CHART_DATA.planets.map((p, i) => {
        const angle = ((i * 34 + parseInt(p.degree) * 3 - 90) * Math.PI) / 180;
        const px = cx + planetR * Math.cos(angle);
        const py = cy + planetR * Math.sin(angle);
        const color = PLANET_COLORS[p.planet] || "#ffffff";
        const symbol = PLANET_SYMBOLS[p.planet] || "●";

        return (
          <g key={p.planet}>
            <line
              x1={cx + innerR * Math.cos(angle)}
              y1={cy + innerR * Math.sin(angle)}
              x2={px}
              y2={py}
              stroke={color}
              strokeWidth="0.5"
              strokeOpacity="0.3"
            />
            <circle cx={px} cy={py} r="10" fill={color + "20"} stroke={color + "60"} strokeWidth="0.5" />
            <text x={px} y={py} textAnchor="middle" dominantBaseline="middle" fontSize="9" fill={color} style={{ fontFamily: "serif" }}>
              {symbol}
            </text>
          </g>
        );
      })}

      {/* Center dot */}
      <circle cx={cx} cy={cy} r="3" fill="rgba(160,100,255,0.8)" />
      <circle cx={cx} cy={cy} r="6" fill="none" stroke="rgba(160,100,255,0.3)" strokeWidth="1" />
    </svg>
  );
}
