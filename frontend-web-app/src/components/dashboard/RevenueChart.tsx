"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { ChevronDown, TrendingUp, TrendingDown, Users, CalendarDays, DollarSign, Ban } from 'lucide-react';

interface RevenueChartProps {
  data: Array<{ time: string; revenue: number; bookings: number }>;
}

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <Card className="col-span-full lg:col-span-3 bg-card border-border/50 rounded-[1.25rem] shadow-sm relative overflow-hidden flex flex-col">
      <CardHeader className="pt-6 px-6 flex flex-row items-start justify-between">
        <div>
          <CardTitle className="text-base font-medium text-slate-300">Revenue & Booking Pace</CardTitle>
          <CardDescription className="text-sm text-slate-500 mt-1">Today's performance across all channels</CardDescription>
        </div>
        <button className="flex items-center gap-2 text-xs font-medium text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 transition-colors">
          This Week
          <ChevronDown className="h-3 w-3 text-slate-500" />
        </button>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col px-6 pb-6">
        {/* Custom Legend */}
        <div className="flex items-center gap-6 mb-6 mt-2">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[#d4af37]" />
            <span className="text-sm text-slate-300 font-medium">Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-slate-500" />
            <span className="text-sm text-slate-300 font-medium">Bookings</span>
          </div>
        </div>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#64748b" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#ffffff', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                yAxisId="left"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#ffffff', fontSize: 12 }}
                tickFormatter={(value) => `$${value / 1000}K`}
                dx={-10}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                hide
              />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(12px)', color: 'white', boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.5)' }}
                itemStyle={{ fontWeight: 'bold' }}
                labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
                formatter={(value, name) => [
                  name === 'revenue' ? `$${Number(value ?? 0).toLocaleString()}` : (value ?? 0),
                  String(name ?? '').charAt(0).toUpperCase() + String(name ?? '').slice(1)
                ]}
              />
              <Area 
                yAxisId="right"
                type="monotone" 
                dataKey="bookings" 
                stroke="#64748b" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorBookings)" 
              />
              <Area 
                yAxisId="left"
                type="monotone" 
                dataKey="revenue" 
                stroke="#d4af37" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
                activeDot={{ r: 6, fill: "#d4af37", stroke: "#000", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 mt-6 border-t border-white/5">
          <div className="flex gap-3">
            <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <DollarSign className="h-4 w-4 text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Total Revenue</p>
              <p className="text-lg font-bold text-white mt-0.5">$128,540</p>
              <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1 font-medium">
                <TrendingUp className="h-3 w-3" /> 6.3% <span className="text-slate-500 font-normal">vs last week</span>
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <CalendarDays className="h-4 w-4 text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Total Bookings</p>
              <p className="text-lg font-bold text-white mt-0.5">842</p>
              <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1 font-medium">
                <TrendingUp className="h-3 w-3" /> 7.8% <span className="text-slate-500 font-normal">vs last week</span>
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <Users className="h-4 w-4 text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Avg. Length of Stay</p>
              <p className="text-lg font-bold text-white mt-0.5">2.6 Nights</p>
              <p className="text-xs text-rose-400 mt-1 flex items-center gap-1 font-medium">
                <TrendingDown className="h-3 w-3" /> 1.2% <span className="text-slate-500 font-normal">vs last week</span>
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <Ban className="h-4 w-4 text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Cancellation Rate</p>
              <p className="text-lg font-bold text-white mt-0.5">8.2%</p>
              <p className="text-xs text-rose-400 mt-1 flex items-center gap-1 font-medium">
                <TrendingDown className="h-3 w-3" /> 0.6% <span className="text-slate-500 font-normal">vs last week</span>
              </p>
            </div>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
