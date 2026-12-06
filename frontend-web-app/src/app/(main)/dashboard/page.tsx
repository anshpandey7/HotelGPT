"use client";

import React, { useEffect, useState } from 'react';
import { BentoTopRow } from '@/components/dashboard/BentoTopRow';
import { BookingsByCategory } from '@/components/dashboard/BookingsByCategory';
import { SeasonalityCard } from '@/components/dashboard/SeasonalityCard';
import { AIInsights } from '@/components/dashboard/AIInsights';
import { dashboardService } from '@/lib/api/dashboardService';
import { DEMO_METRICS, DEMO_AI_INSIGHTS } from '@/lib/api/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Activity, Clock } from 'lucide-react';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState(DEMO_METRICS);
  const [insights, setInsights] = useState(DEMO_AI_INSIGHTS);

  useEffect(() => {
    let active = true;
    async function loadData() {
      try {
        const [kpiRes, insightsRes] = await Promise.all([
          dashboardService.getKPIs() as Promise<typeof DEMO_METRICS>,
          dashboardService.getAIInsights() as Promise<typeof DEMO_AI_INSIGHTS>,
        ]);
        if (!active) return;
        if (kpiRes) setMetrics(kpiRes);
        if (insightsRes) setInsights(insightsRes);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className="flex flex-col gap-5 rounded-3xl p-4 sm:p-6 border border-white/[0.06]"
      style={{
        backgroundColor: '#090a0d',
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Top Bento Row: Revenue + Sessions */}
      <BentoTopRow totalRevenue={metrics.totalRevenue} adr={metrics.adr} />

      {/* Main Bento Row: Bookings by Category + Seasonality */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <BookingsByCategory />
        <SeasonalityCard />
      </div>

      {/* Bottom Operational & AI Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <AIInsights insights={insights} />

        <Card className="col-span-full lg:col-span-3 bg-[#111317] border-white/[0.08] rounded-2xl shadow-lg relative overflow-hidden">
          <CardHeader className="pt-5 px-5 pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-zinc-200">
              <Activity className="h-4 w-4 text-emerald-400" />
              Live Operations &amp; AI Activity
            </CardTitle>
            <CardDescription className="text-xs text-zinc-500">
              Real-time hotel status ({metrics.occupancy}% occupancy • ${metrics.revpar.toFixed(2)} RevPAR)
            </CardDescription>
          </CardHeader>
          <CardContent className="px-5 pb-5 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border border-white/[0.06] bg-[#0a0b0e] p-3">
                <p className="text-[11px] text-zinc-500">Rooms Ready</p>
                <p className="text-xl font-semibold text-emerald-400 tabular-nums mt-1">{metrics.roomsReady}</p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-[#0a0b0e] p-3">
                <p className="text-[11px] text-zinc-500">Needs Cleaning</p>
                <p className="text-xl font-semibold text-amber-400 tabular-nums mt-1">{metrics.roomsDirty}</p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-[#0a0b0e] p-3">
                <p className="text-[11px] text-zinc-500">Maintenance</p>
                <p className="text-xl font-semibold text-rose-400 tabular-nums mt-1">{metrics.maintenanceIssues}</p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-[#0a0b0e] p-3">
                <p className="text-[11px] text-zinc-500">AI Tasks Today</p>
                <p className="text-xl font-semibold text-white tabular-nums mt-1">{metrics.aiTasksCompleted}</p>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-white/[0.06]">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                <Clock className="h-3.5 w-3.5 text-zinc-500" />
                Recent AI Activity
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { time: '10 mins ago', text: 'Reception Agent answered FAQ for Guest in 402', color: 'bg-sky-400' },
                  { time: '32 mins ago', text: 'Booking Agent finalized reservation for John Doe', color: 'bg-emerald-400' },
                  { time: '1 hour ago', text: 'Housekeeping Agent reassigned priority queue', color: 'bg-violet-400' },
                  { time: '2 hours ago', text: 'Concierge Agent booked airport taxi', color: 'bg-amber-400' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 rounded-xl border border-white/[0.05] bg-[#0a0b0e] p-3">
                    <div className={`mt-1.5 h-2 w-2 rounded-full ${item.color} shrink-0`} />
                    <div>
                      <p className="text-xs font-medium text-zinc-300 leading-snug">{item.text}</p>
                      <p className="text-[11px] text-zinc-500 mt-1">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
