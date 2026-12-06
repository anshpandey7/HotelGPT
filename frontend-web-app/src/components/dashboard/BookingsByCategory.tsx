"use client";

import React, { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';

const LEGEND_ITEMS = [
  { label: 'Suites', color: '#7bf542' },
  { label: 'Deluxe', color: '#8b5cf6' },
  { label: 'Corporate', color: '#f5b800' },
  { label: 'Packages', color: '#ff521b' },
  { label: 'Direct', color: '#52525b' },
];

const PERIOD_SUMMARIES = [
  { label: 'Weekly', value: '$2,197', trend: '19.6%', prev: 'vs $1,340 last week', dot: '#7bf542' },
  { label: 'Monthly', value: '$8,903', trend: '1.9%', prev: 'vs $5,441 last month', dot: '#38bdf8' },
  { label: 'Yearly', value: '$98,134', trend: '22%', prev: 'vs $76,330 last year', dot: '#f5b800' },
];

const CITY_BREAKDOWN = [
  { city: 'New York', weekly: '$20,030', monthly: '$50,331', yearly: '$270,120' },
  { city: 'London', weekly: '$18,782', monthly: '$40,795', yearly: '$210,650' },
  { city: 'Tokyo', weekly: '$14,221', monthly: '$30,123', yearly: '$200,080' },
];

interface TileProps {
  label: string;
  count: number;
  share: string;
  bg: string;
  textColor?: string;
  badgeBg?: string;
  className?: string;
  active: boolean;
  onSelect: () => void;
}

function CategoryTile({
  label,
  count,
  share,
  bg,
  textColor = 'text-zinc-950',
  className = '',
  active,
  onSelect,
}: TileProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      style={{ backgroundColor: bg }}
      className={`group relative flex flex-col justify-between rounded-xl p-3 text-left transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
        active ? 'ring-2 ring-white scale-[1.01]' : ''
      } ${textColor} ${className}`}
    >
      <div className="flex items-center gap-1.5">
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-black/20 text-white">
          <Plus className="h-2.5 w-2.5" />
        </span>
        <span className="text-[10px] font-bold tracking-wider uppercase opacity-85">{label}</span>
      </div>
      <div className="flex items-end justify-between gap-2 mt-4">
        <span className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight tabular-nums leading-none">
          {count}
        </span>
        <span className="rounded-md bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold text-white tabular-nums">
          {share}
        </span>
      </div>
    </button>
  );
}

export function BookingsByCategory() {
  const [selectedTile, setSelectedTile] = useState<string | null>(null);

  const toggle = (key: string) => setSelectedTile((prev) => (prev === key ? null : key));

  return (
    <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#111317] p-5 shadow-lg flex flex-col justify-between gap-5">
      {/* Header + Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-medium text-zinc-200">Bookings by category</h2>
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-zinc-400">
          {LEGEND_ITEMS.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-[2px]" style={{ backgroundColor: item.color }} />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      {/* Period Summary KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {PERIOD_SUMMARIES.map((period) => (
          <div key={period.label} className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: period.dot }} />
              <span>{period.label}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold tracking-tight text-white tabular-nums">
                {period.value}
              </span>
              <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-emerald-400 tabular-nums">
                <ArrowUpRight className="h-3 w-3" />
                {period.trend}
              </span>
            </div>
            <p className="text-[11px] text-zinc-500">{period.prev}</p>
          </div>
        ))}
      </div>

      {/* Bento Mosaic Grid */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-12">
        {/* Col 1: Deluxe King + Executive */}
        <div className="col-span-1 sm:col-span-3 grid grid-rows-2 gap-2.5 min-h-[250px]">
          <CategoryTile
            label="Deluxe"
            count={551}
            share="12.47%"
            bg="#8b4cf6"
            textColor="text-white"
            active={selectedTile === 'Deluxe'}
            onSelect={() => toggle('Deluxe')}
          />
          <CategoryTile
            label="Executive"
            count={532}
            share="12.04%"
            bg="#8b4cf6"
            textColor="text-white"
            active={selectedTile === 'Executive'}
            onSelect={() => toggle('Executive')}
          />
        </div>

        {/* Col 2: Suites + Penthouse */}
        <div className="col-span-1 sm:col-span-3 grid grid-rows-2 gap-2.5 min-h-[250px]">
          <CategoryTile
            label="Suites"
            count={509}
            share="11.52%"
            bg="#7bf542"
            active={selectedTile === 'Suites'}
            onSelect={() => toggle('Suites')}
          />
          <CategoryTile
            label="Penthouse"
            count={498}
            share="11.27%"
            bg="#8b4cf6"
            textColor="text-white"
            active={selectedTile === 'Penthouse'}
            onSelect={() => toggle('Penthouse')}
          />
        </div>

        {/* Col 3 + 4: Right Mosaic */}
        <div className="col-span-2 sm:col-span-6 grid grid-cols-12 gap-2.5 min-h-[250px]">
          {/* Top-left: Corporate */}
          <CategoryTile
            label="Corporate"
            count={445}
            share="10.07%"
            bg="#f5b800"
            className="col-span-6"
            active={selectedTile === 'Corporate'}
            onSelect={() => toggle('Corporate')}
          />
          {/* Top-right: Standard */}
          <CategoryTile
            label="Standard"
            count={412}
            share="9.32%"
            bg="#8b4cf6"
            textColor="text-white"
            className="col-span-6"
            active={selectedTile === 'Standard'}
            onSelect={() => toggle('Standard')}
          />

          {/* Bottom-left stack: Direct + Ocean View */}
          <div className="col-span-5 flex flex-col gap-2.5">
            <CategoryTile
              label="Direct"
              count={380}
              share="8.6%"
              bg="#52525b"
              textColor="text-white"
              className="flex-1"
              active={selectedTile === 'Direct'}
              onSelect={() => toggle('Direct')}
            />
            <CategoryTile
              label="Ocean View"
              count={353}
              share="7.99%"
              bg="#7bf542"
              className="flex-1"
              active={selectedTile === 'Ocean View'}
              onSelect={() => toggle('Ocean View')}
            />
          </div>

          {/* Bottom-right mosaic: Spa & Dining + Loyalty + Other */}
          <div className="col-span-7 flex flex-col gap-2.5">
            <CategoryTile
              label="Packages"
              count={331}
              share="7.49%"
              bg="#ff521b"
              textColor="text-zinc-950"
              className="flex-1"
              active={selectedTile === 'Packages'}
              onSelect={() => toggle('Packages')}
            />
            <div className="grid grid-cols-12 gap-2.5 flex-1">
              <CategoryTile
                label="Loyalty"
                count={290}
                share="6.56%"
                bg="#f5b800"
                className="col-span-9"
                active={selectedTile === 'Loyalty'}
                onSelect={() => toggle('Loyalty')}
              />
              <button
                type="button"
                onClick={() => toggle('Other')}
                title="Other add-ons (118 • 2.67%)"
                className={`col-span-3 rounded-xl bg-[#52525b] p-2.5 flex flex-col items-start justify-start text-white transition-all hover:brightness-110 ${
                  selectedTile === 'Other' ? 'ring-2 ring-white' : ''
                }`}
              >
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-black/25">
                  <Plus className="h-2.5 w-2.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* City Breakdown Table */}
      <div className="overflow-x-auto pt-1">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/[0.06] text-zinc-500">
              <th className="py-2 text-left font-normal">City</th>
              <th className="py-2 text-right font-normal">Weekly</th>
              <th className="py-2 text-right font-normal">Monthly</th>
              <th className="py-2 text-right font-normal">Yearly</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06] tabular-nums">
            {CITY_BREAKDOWN.map((row) => (
              <tr key={row.city} className="hover:bg-white/[0.02] transition-colors">
                <td className="py-2.5 text-zinc-300 font-medium">{row.city}</td>
                <td className="py-2.5 text-right text-white font-semibold">{row.weekly}</td>
                <td className="py-2.5 text-right text-white font-semibold">{row.monthly}</td>
                <td className="py-2.5 text-right text-white font-semibold">{row.yearly}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
