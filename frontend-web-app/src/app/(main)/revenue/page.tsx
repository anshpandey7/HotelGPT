"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, DollarSign, Percent, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const MONTHLY_REVENUE = [
  { month: 'Jan', revenue: 450000 },
  { month: 'Feb', revenue: 420000 },
  { month: 'Mar', revenue: 580000 },
  { month: 'Apr', revenue: 620000 },
  { month: 'May', revenue: 750000 },
  { month: 'Jun', revenue: 820000 },
  { month: 'Jul', revenue: 950000 },
  { month: 'Aug', revenue: 1100000 },
  { month: 'Sep', revenue: 1050000 },
  { month: 'Oct', revenue: 980000 },
  { month: 'Nov', revenue: 1150000 },
  { month: 'Dec', revenue: 1200000 },
];

export default function RevenuePage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-foreground drop-shadow-sm">Revenue Intelligence</h1>
          <p className="text-foreground/60 mt-1">Real-time financial performance and automated pricing insights.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500 group">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-foreground/60">Total Revenue</p>
                <p className="text-3xl font-display font-bold text-foreground drop-shadow-sm mt-2">₹1.2M</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 shadow-[0_0_10px_oklch(var(--primary)/0.15)] group-hover:border-primary/40 transition-colors">
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-emerald-400 mr-1" />
              <span className="text-emerald-400 font-medium">+14.5%</span>
              <span className="text-foreground/50 ml-2">vs last month</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500 group">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-foreground/60">ADR</p>
                <p className="text-3xl font-display font-bold text-foreground drop-shadow-sm mt-2">₹12,500</p>
              </div>
              <div className="p-3 bg-blue-400/10 rounded-xl border border-blue-400/20 shadow-[0_0_10px_rgba(96,165,250,0.1)] group-hover:border-blue-400/40 transition-colors">
                <Activity className="h-5 w-5 text-blue-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-emerald-400 mr-1" />
              <span className="text-emerald-400 font-medium">+5.2%</span>
              <span className="text-foreground/50 ml-2">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500 group">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-foreground/60">RevPAR</p>
                <p className="text-3xl font-display font-bold text-foreground drop-shadow-sm mt-2">₹9,800</p>
              </div>
              <div className="p-3 bg-emerald-400/10 rounded-xl border border-emerald-400/20 shadow-[0_0_10px_rgba(52,211,153,0.1)] group-hover:border-emerald-400/40 transition-colors">
                <DollarSign className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-emerald-400 mr-1" />
              <span className="text-emerald-400 font-medium">+8.1%</span>
              <span className="text-foreground/50 ml-2">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500 group">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-foreground/60">Occupancy</p>
                <p className="text-3xl font-display font-bold text-foreground drop-shadow-sm mt-2">78%</p>
              </div>
              <div className="p-3 bg-rose-400/10 rounded-xl border border-rose-400/20 shadow-[0_0_10px_rgba(251,113,133,0.1)] group-hover:border-rose-400/40 transition-colors">
                <Percent className="h-5 w-5 text-rose-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-emerald-400 mr-1" />
              <span className="text-emerald-400 font-medium">+2.4%</span>
              <span className="text-foreground/50 ml-2">vs last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm">
        <CardHeader className="border-b border-border/50 pb-4">
          <CardTitle className="text-foreground font-display text-lg">Revenue Overview</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={MONTHLY_REVENUE}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#ffffff', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#ffffff', fontSize: 12 }}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                  dx={-10}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(12px)', color: 'white', boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.5)' }}
                  itemStyle={{ color: '#d4af37', fontWeight: 'bold' }}
                  formatter={(value) => [`₹${Number(value ?? 0).toLocaleString()}`, 'Revenue']}
                />
                <Bar 
                  dataKey="revenue" 
                  fill="#d4af37" 
                  radius={[4, 4, 0, 0]} 
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
