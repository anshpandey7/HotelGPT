"use client";

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const REVENUE_POINTS = [
  { label: 'Day 1', value: 7420 },
  { label: 'Day 5', value: 7680 },
  { label: 'Day 9', value: 7540 },
  { label: 'Day 13', value: 7920 },
  { label: 'Day 17', value: 7810 },
  { label: 'Day 21', value: 8240 },
  { label: 'Day 25', value: 8590 },
  { label: 'Day 28', value: 8780 },
  { label: 'Day 30', value: 9134 },
];

const SESSION_HOURS = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '23:59'];
const DESKTOP_SESSIONS = [2100, 2150, 2480, 4200, 6100, 6500, 5600, 3900, 2600];
const MOBILE_SESSIONS = [1800, 1750, 1450, 2100, 2250, 1200, 220, 480, 1750];
const PRIOR_DESKTOP = [1900, 2000, 2200, 3600, 5100, 5400, 4800, 3300, 2400];
const PRIOR_MOBILE = [1650, 1600, 1300, 1750, 1950, 1050, 500, 800, 1550];

function buildSmoothPath(points: Array<{ x: number; y: number }>) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

const round2 = (n: number) => Number(n.toFixed(2));

export function BentoTopRow({ totalRevenue = 23800, adr = 249 }: { totalRevenue?: number; adr?: number }) {
  const [hoveredRevIdx, setHoveredRevIdx] = useState<number | null>(null);
  const [hoveredHourIdx, setHoveredHourIdx] = useState<number | null>(null);

  // Scale sparkline points smoothly to match totalRevenue while keeping the upward curve shape
  const scaleFactor = totalRevenue / 9134;
  const scaledPoints = REVENUE_POINTS.map((pt, i) => ({
    label: pt.label,
    value: i === REVENUE_POINTS.length - 1 ? totalRevenue : Math.round(pt.value * scaleFactor),
  }));
  const revMin = Math.min(...scaledPoints.map((p) => p.value)) * 0.96;
  const revMax = Math.max(...scaledPoints.map((p) => p.value)) * 1.02;
  const revCoords = scaledPoints.map((pt, i) => ({
    ...pt,
    x: round2(10 + (i / (scaledPoints.length - 1)) * 165),
    y: round2(82 - ((pt.value - revMin) / Math.max(1, revMax - revMin)) * 66),
  }));
  const revLine = buildSmoothPath(revCoords);
  const revArea = `${revLine} L ${revCoords[revCoords.length - 1].x.toFixed(2)} 90 L ${revCoords[0].x.toFixed(2)} 90 Z`;

  const revTicks = [0.2, 0.45, 0.7, 0.95].map((ratio) => {
    const val = revMin + (revMax - revMin) * ratio;
    return {
      y: round2(82 - ((val - revMin) / Math.max(1, revMax - revMin)) * 66),
      label: val >= 1000 ? `${(val / 1000).toFixed(1)}K` : `${Math.round(val)}`,
    };
  });

  // Sessions multi-spline coordinates (viewBox 420 x 116)
  const sesMin = 0;
  const sesMax = 7000;
  const toSessionPoints = (vals: number[]) =>
    vals.map((v, i) => ({
      x: round2(12 + (i / (vals.length - 1)) * 396),
      y: round2(102 - ((v - sesMin) / (sesMax - sesMin)) * 86),
    }));

  const desktopPts = toSessionPoints(DESKTOP_SESSIONS);
  const mobilePts = toSessionPoints(MOBILE_SESSIONS);
  const priorDesktopPts = toSessionPoints(PRIOR_DESKTOP);
  const priorMobilePts = toSessionPoints(PRIOR_MOBILE);

  const activeRev = hoveredRevIdx !== null ? revCoords[hoveredRevIdx] : revCoords[revCoords.length - 1];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Revenue Card */}
      <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#111317] p-5 shadow-lg flex flex-col justify-between gap-4 sm:flex-row sm:items-stretch">
        <div className="flex flex-col justify-between min-w-[165px]">
          <span className="text-xs font-medium text-zinc-400">Revenue</span>
          <div className="my-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl sm:text-[2.25rem] font-semibold tracking-tight text-white tabular-nums leading-none">
                ${totalRevenue.toLocaleString('en-US')}
              </span>
              <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-400 tabular-nums">
                <ArrowUpRight className="h-3.5 w-3.5" />
                2.5%
              </span>
            </div>
          </div>
          <span className="text-xs text-zinc-500 tabular-nums">
            Avg. booking <span className="text-zinc-300 font-medium">${Math.round(adr)}</span>
          </span>
        </div>

        <div className="relative flex-1 rounded-xl border border-white/[0.08] bg-[#0a0b0e] px-3 py-2.5 min-h-[116px]">
          <div className="flex items-center justify-between text-[10px] text-zinc-500 mb-1">
            <span>Last 30 days</span>
            {hoveredRevIdx !== null && (
              <span className="text-emerald-400 font-medium tabular-nums">
                {activeRev.label}: ${activeRev.value.toLocaleString('en-US')}
              </span>
            )}
          </div>
          <svg viewBox="0 0 220 96" className="w-full h-[84px] overflow-visible">
            <defs>
              <linearGradient id="bentoRevFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Right-aligned Y ticks & faint gridlines */}
            {revTicks.map((tick) => (
              <g key={tick.label}>
                <line x1="8" y1={tick.y} x2="178" y2={tick.y} stroke="rgba(255,255,255,0.06)" strokeDasharray="2 3" />
                <text x="184" y={round2(tick.y + 3)} fill="#71717a" fontSize="9" className="tabular-nums">
                  {tick.label}
                </text>
              </g>
            ))}

            <path d={revArea} fill="url(#bentoRevFill)" />
            <path d={revLine} fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />

            {/* Interactive hover targets */}
            {revCoords.map((pt, i) => (
              <g key={pt.label}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={hoveredRevIdx === i || (hoveredRevIdx === null && i === revCoords.length - 1) ? 3.5 : 0}
                  fill="#34d399"
                  stroke="#0a0b0e"
                  strokeWidth="1.5"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="10"
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredRevIdx(i)}
                  onMouseLeave={() => setHoveredRevIdx(null)}
                />
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Sessions Card */}
      <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#111317] p-5 shadow-lg flex flex-col justify-between gap-4 sm:flex-row sm:items-stretch">
        <div className="flex flex-col justify-between min-w-[205px]">
          <span className="text-xs font-medium text-zinc-400">Sessions</span>
          <div className="my-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl sm:text-[2.25rem] font-semibold tracking-tight text-white tabular-nums leading-none">
                48,210
              </span>
              <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-400 tabular-nums">
                <ArrowUpRight className="h-3.5 w-3.5" />
                12.4%
              </span>
            </div>
            <p className="text-xs text-zinc-500 mt-1.5">By hour, last 3 weeks</p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 text-[11px] text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3 rounded-full bg-sky-400" />
              Desktop
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3 rounded-full bg-pink-500" />
              Mobile
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3 rounded-full bg-zinc-600" />
              Prior weeks
            </span>
          </div>
        </div>

        <div className="relative flex-1 rounded-xl border border-white/[0.08] bg-[#0a0b0e] px-3 py-2 min-h-[116px]">
          {hoveredHourIdx !== null && (
            <div className="absolute right-3 top-2 z-10 rounded-md border border-white/10 bg-[#14171c]/95 px-2.5 py-1 text-[10px] text-zinc-200 shadow-md tabular-nums">
              <span className="text-zinc-400 mr-2">{SESSION_HOURS[hoveredHourIdx]}</span>
              <span className="text-sky-400 mr-2">D: {DESKTOP_SESSIONS[hoveredHourIdx].toLocaleString()}</span>
              <span className="text-pink-400">M: {MOBILE_SESSIONS[hoveredHourIdx].toLocaleString()}</span>
            </div>
          )}
          <svg viewBox="0 0 420 112" className="w-full h-[100px]">
            <defs>
              <linearGradient id="desktopStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="60%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
              <linearGradient id="mobileStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#facc15" />
                <stop offset="50%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>

            {/* Subtle grid */}
            {[24, 48, 72, 96].map((y) => (
              <line key={y} x1="12" y1={y} x2="408" y2={y} stroke="rgba(255,255,255,0.05)" />
            ))}
            {[60, 125, 190, 255, 320, 385].map((x) => (
              <line key={x} x1={x} y1="12" x2={x} y2="104" stroke="rgba(255,255,255,0.04)" strokeDasharray="2 3" />
            ))}

            {/* Prior weeks curves */}
            <path d={buildSmoothPath(priorDesktopPts)} fill="none" stroke="rgba(99,102,241,0.3)" strokeWidth="1.25" />
            <path d={buildSmoothPath(priorMobilePts)} fill="none" stroke="rgba(236,72,153,0.28)" strokeWidth="1.25" />

            {/* Current curves */}
            <path d={buildSmoothPath(desktopPts)} fill="none" stroke="url(#desktopStroke)" strokeWidth="2.25" strokeLinecap="round" />
            <path d={buildSmoothPath(mobilePts)} fill="none" stroke="url(#mobileStroke)" strokeWidth="2.25" strokeLinecap="round" />

            {/* Hover bands */}
            {desktopPts.map((pt, i) => (
              <g key={SESSION_HOURS[i]}>
                {hoveredHourIdx === i && (
                  <>
                    <line x1={pt.x} y1="12" x2={pt.x} y2="104" stroke="rgba(255,255,255,0.18)" strokeDasharray="2 2" />
                    <circle cx={pt.x} cy={pt.y} r="3.5" fill="#38bdf8" stroke="#0a0b0e" strokeWidth="1.5" />
                    <circle cx={mobilePts[i].x} cy={mobilePts[i].y} r="3.5" fill="#ec4899" stroke="#0a0b0e" strokeWidth="1.5" />
                  </>
                )}
                <rect
                  x={pt.x - 20}
                  y="8"
                  width="40"
                  height="96"
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredHourIdx(i)}
                  onMouseLeave={() => setHoveredHourIdx(null)}
                />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}
