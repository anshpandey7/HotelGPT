"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart4, PieChart, Activity, Globe, ArrowUpRight } from 'lucide-react';

const trafficSources = [
  { name: 'Direct Website', visitors: '45,210', conversion: '8.4%', revenue: '₹842,500', share: 64, color: 'bg-[#d4af37]' },
  { name: 'Booking.com', visitors: '18,400', conversion: '4.2%', revenue: '₹210,000', share: 22, color: 'bg-blue-500' },
  { name: 'Expedia', visitors: '8,100', conversion: '3.8%', revenue: '₹95,000', share: 9, color: 'bg-amber-500' },
  { name: 'Airbnb', visitors: '4,500', conversion: '5.1%', revenue: '₹52,500', share: 5, color: 'bg-rose-500' },
];

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-foreground drop-shadow-sm">Platform Analytics</h1>
          <p className="text-foreground/60 mt-1">High-level usage metrics and global traffic sources.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500 group">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-foreground/60">Total Bookings</p>
                <p className="text-3xl font-display font-bold text-foreground drop-shadow-sm mt-2">1,482</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 shadow-[0_0_10px_oklch(var(--primary)/0.15)] group-hover:border-primary/40 transition-colors">
                <BarChart4 className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500 group">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-foreground/60">Direct Traffic</p>
                <p className="text-3xl font-display font-bold text-foreground drop-shadow-sm mt-2">64%</p>
              </div>
              <div className="p-3 bg-blue-400/10 rounded-xl border border-blue-400/20 shadow-[0_0_10px_rgba(96,165,250,0.1)] group-hover:border-blue-400/40 transition-colors">
                <PieChart className="h-5 w-5 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500 group">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-foreground/60">Active Users</p>
                <p className="text-3xl font-display font-bold text-foreground drop-shadow-sm mt-2">2,109</p>
              </div>
              <div className="p-3 bg-emerald-400/10 rounded-xl border border-emerald-400/20 shadow-[0_0_10px_rgba(52,211,153,0.1)] group-hover:border-emerald-400/40 transition-colors">
                <Activity className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500 group">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-foreground/60">Global Reach</p>
                <p className="text-3xl font-display font-bold text-foreground drop-shadow-sm mt-2">42</p>
              </div>
              <div className="p-3 bg-purple-400/10 rounded-xl border border-purple-400/20 shadow-[0_0_10px_rgba(192,132,252,0.1)] group-hover:border-purple-400/40 transition-colors">
                <Globe className="h-5 w-5 text-purple-400" />
              </div>
            </div>
            <p className="text-xs text-foreground/50 mt-2">Countries this month</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm">
        <CardHeader className="border-b border-border/50 pb-4">
          <CardTitle className="text-foreground font-display text-lg">Traffic Sources & Conversion</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-8">
            {trafficSources.map((source, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center gap-6 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-full md:w-48">
                  <p className="text-sm font-semibold text-white flex items-center gap-1">
                    {source.name}
                    {i === 0 && <ArrowUpRight className="h-3 w-3 text-emerald-400" />}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{source.visitors} visitors</p>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400 font-medium">Traffic Share</span>
                    <span className="text-xs text-white font-bold">{source.share}%</span>
                  </div>
                  <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden shadow-inner">
                    <div className={`h-full ${source.color} rounded-full shadow-[0_0_10px_currentColor]`} style={{ width: `${source.share}%` }} />
                  </div>
                </div>
                
                <div className="w-full md:w-32 md:text-right border-l border-white/10 pl-6 md:pl-0 md:border-none">
                  <p className="text-sm font-bold text-emerald-400">{source.conversion}</p>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 mt-1 font-semibold">Conversion</p>
                </div>
                
                <div className="w-full md:w-32 md:text-right border-l border-white/10 pl-6 md:pl-0 md:border-none">
                  <p className="text-sm font-bold text-white">{source.revenue}</p>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 mt-1 font-semibold">Revenue</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
