"use client";
import { ZODIAC_SIGNS } from "@/lib/mock-data";

interface ZodiacWheelProps {
  highlightSign?: string;
  size?: number;
}

export default function ZodiacWheel({ highlightSign, size = 280 }: ZodiacWheelProps) {
  const center = size / 2;
  const outerR = (size / 2) - 10;
  const innerR = outerR * 0.65;
  const symbolR = (outerR + innerR) / 2;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="zodiac-ring">
      {/* Outer ring */}
      <circle cx={center} cy={center} r={outerR} fill="none" stroke="rgba(160,100,255,0.2)" strokeWidth="1" />
      <circle cx={center} cy={center} r={innerR} fill="none" stroke="rgba(160,100,255,0.15)" strokeWidth="1" />

      {/* Glow center */}
      <circle cx={center} cy={center} r={innerR * 0.7} fill="url(#centerGlow)" />

      <defs>
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(96,48,255,0.3)" />
          <stop offset="100%" stopColor="rgba(96,48,255,0)" />
        </radialGradient>
      </defs>

      {ZODIAC_SIGNS.map((z, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x = center + symbolR * Math.cos(angle);
        const y = center + symbolR * Math.sin(angle);
        const isHighlighted = z.sign === highlightSign;

        // Segment
        const startAngle = ((i * 30 - 90) * Math.PI) / 180;
        const endAngle = (((i + 1) * 30 - 90) * Math.PI) / 180;
        const x1 = center + outerR * Math.cos(startAngle);
        const y1 = center + outerR * Math.sin(startAngle);
        const x2 = center + innerR * Math.cos(startAngle);
        const y2 = center + innerR * Math.sin(startAngle);
        const x3 = center + outerR * Math.cos(endAngle);
        const y3 = center + outerR * Math.sin(endAngle);
        const x4 = center + innerR * Math.cos(endAngle);
        const y4 = center + innerR * Math.sin(endAngle);

        return (
          <g key={z.sign}>
            <path
              d={`M ${x1} ${y1} A ${outerR} ${outerR} 0 0 1 ${x3} ${y3} L ${x4} ${y4} A ${innerR} ${innerR} 0 0 0 ${x2} ${y2} Z`}
              fill={isHighlighted ? z.color + "33" : "rgba(96,48,255,0.05)"}
              stroke={isHighlighted ? z.color : "rgba(160,100,255,0.2)"}
              strokeWidth={isHighlighted ? "1.5" : "0.5"}
            />
            <text
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={isHighlighted ? "14" : "11"}
              fill={isHighlighted ? z.color : "rgba(200,180,255,0.7)"}
              style={{ fontFamily: "serif" }}
            >
              {z.symbol}
            </text>
          </g>
        );
      })}

      {/* Spoke lines */}
      {ZODIAC_SIGNS.map((_, i) => {
        const angle = ((i * 30 - 90) * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={center + innerR * Math.cos(angle)}
            y1={center + innerR * Math.sin(angle)}
            x2={center + outerR * Math.cos(angle)}
            y2={center + outerR * Math.sin(angle)}
            stroke="rgba(160,100,255,0.15)"
            strokeWidth="0.5"
          />
        );
      })}
    </svg>
  );
}
