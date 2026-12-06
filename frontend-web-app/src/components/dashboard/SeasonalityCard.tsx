"use client";

import React, { useState } from 'react';
import { ArrowUpRight, Hexagon } from 'lucide-react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const YEAR_DATA = {
  '2026': {
    values: [0.58, 0.72, 0.78, 0.68, 0.84, 0.62, 0.45, 0.74, 0.86, 0.79, 0.91, 0.65],
    monthlyAvg: '$8,097',
    monthlyTrend: '19.6%',
    monthlySub: '44,214 room nights',
    yearTotal: '$312,134',
    yearTrend: '2.5%',
    yearSub: '381,002 room nights',
    cities: [
      { name: 'New York', nights: '201,192' },
      { name: 'London', nights: '192,054' },
      { name: 'Tokyo', nights: '161,300' },
    ],
  },
  '2025': {
    values: [0.52, 0.61, 0.69, 0.74, 0.79, 0.71, 0.56, 0.66, 0.75, 0.73, 0.81, 0.6],
    monthlyAvg: '$7,140',
    monthlyTrend: '14.2%',
    monthlySub: '39,840 room nights',
    yearTotal: '$284,620',
    yearTrend: '4.1%',
    yearSub: '352,410 room nights',
    cities: [
      { name: 'New York', nights: '184,320' },
      { name: 'London', nights: '175,180' },
      { name: 'Tokyo', nights: '149,890' },
    ],
  },
} as const;

function buildClosedSmoothPath(points: Array<{ x: number; y: number }>) {
  const n = points.length;
  if (n < 3) return '';
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return `${d} Z`;
}

const round2 = (n: number) => Number(n.toFixed(2));

export function SeasonalityCard() {
  const [year, setYear] = useState<'2026' | '2025'>('2026');
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  const data = YEAR_DATA[year];
  const cx = 140;
  const cy = 140;
  const maxR = 104;

  const points = data.values.map((v, i) => {
    const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const r = v * maxR;
    return {
      x: round2(cx + Math.cos(angle) * r),
      y: round2(cy + Math.sin(angle) * r),
      labelX: round2(cx + Math.cos(angle) * (maxR + 18)),
      labelY: round2(cy + Math.sin(angle) * (maxR + 18) + 3),
      spokeX: round2(cx + Math.cos(angle) * maxR),
      spokeY: round2(cy + Math.sin(angle) * maxR),
      occupancy: Math.round(v * 100),
      month: MONTHS[i],
    };
  });

  const splinePath = buildClosedSmoothPath(points);

  return (
    <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#111317] p-5 shadow-lg flex flex-col justify-between gap-4">
      {/* Header + Year Toggle */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-zinc-200">Seasonality</h2>
        <div className="inline-flex rounded-lg border border-white/10 bg-[#0a0b0e] p-0.5 text-xs">
          {(['2026', '2025'] as const).map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors tabular-nums ${
                year === y ? 'bg-white/12 text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* Polar Radar Spline */}
      <div className="relative mx-auto flex items-center justify-center w-full max-w-[290px]">
        <svg viewBox="0 0 280 280" className="w-full h-auto overflow-visible">
          <defs>
            <radialGradient id="seasonalityGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.16" />
              <stop offset="75%" stopColor="#34d399" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Concentric rings */}
          {[0.25, 0.5, 0.75, 1].map((ring) => (
            <circle
              key={ring}
              cx={cx}
              cy={cy}
              r={maxR * ring}
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeDasharray={ring < 1 ? '2 3' : undefined}
            />
          ))}

          {/* Radial spokes & month labels */}
          {points.map((pt, i) => (
            <g key={pt.month}>
              <line x1={cx} y1={cy} x2={pt.spokeX} y2={pt.spokeY} stroke="rgba(255,255,255,0.06)" />
              <text
                x={pt.labelX}
                y={pt.labelY}
                textAnchor="middle"
                fill={hoveredMonth === i ? '#4ade80' : '#71717a'}
                fontSize="10"
                className="transition-colors"
              >
                {pt.month}
              </text>
            </g>
          ))}

          {/* Smooth emerald loop */}
          <path d={splinePath} fill="url(#seasonalityGlow)" stroke="#4ade80" strokeWidth="2" />

          {/* Interactive month points */}
          {points.map((pt, i) => (
            <g key={`pt-${pt.month}`}>
              {hoveredMonth === i && (
                <circle cx={pt.x} cy={pt.y} r="4.5" fill="#4ade80" stroke="#0a0b0e" strokeWidth="2" />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r="11"
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredMonth(i)}
                onMouseLeave={() => setHoveredMonth(null)}
              />
            </g>
          ))}
        </svg>

        {/* Center badge / hovered occupancy readout */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {hoveredMonth !== null ? (
            <div className="rounded-full border border-emerald-400/30 bg-[#0a0b0e]/90 px-2.5 py-1 text-center shadow-md">
              <span className="block text-[10px] text-zinc-400">{points[hoveredMonth].month}</span>
              <span className="block text-xs font-semibold text-emerald-400 tabular-nums">
                {points[hoveredMonth].occupancy}%
              </span>
            </div>
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#14171c] text-zinc-400">
              <Hexagon className="h-4 w-4" />
            </div>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 border-t border-white/[0.06] pt-4">
        <div>
          <p className="text-[11px] text-zinc-400">Monthly avg</p>
          <p className="text-2xl font-semibold tracking-tight text-white tabular-nums mt-0.5">
            {data.monthlyAvg}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-[11px] tabular-nums">
            <span className="inline-flex items-center gap-0.5 text-emerald-400 font-medium">
              <ArrowUpRight className="h-3 w-3" />
              {data.monthlyTrend}
            </span>
            <span className="text-zinc-500">{data.monthlySub}</span>
          </p>
        </div>

        <div>
          <p className="text-[11px] text-zinc-400">Year total</p>
          <p className="text-2xl font-semibold tracking-tight text-white tabular-nums mt-0.5">
            {data.yearTotal}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-[11px] tabular-nums">
            <span className="inline-flex items-center gap-0.5 text-emerald-400 font-medium">
              <ArrowUpRight className="h-3 w-3" />
              {data.yearTrend}
            </span>
            <span className="text-zinc-500">{data.yearSub}</span>
          </p>
        </div>
      </div>

      {/* Top Cities List */}
      <div className="divide-y divide-white/[0.06] border-t border-white/[0.06] text-xs">
        {data.cities.map((c) => (
          <div key={c.name} className="flex items-center justify-between py-2.5">
            <span className="text-zinc-300 font-medium">{c.name}</span>
            <span className="text-white font-semibold tabular-nums">{c.nights}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
