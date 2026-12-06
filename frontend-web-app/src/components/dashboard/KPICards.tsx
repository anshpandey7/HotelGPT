import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUpRight, ArrowDownRight, TrendingUp, Building2, BedDouble, CheckCircle } from 'lucide-react';

interface KPICardsProps {
  metrics: {
    occupancy: number;
    occupancyTrend: number;
    adr: number;
    adrTrend: number;
    revpar: number;
    revparTrend: number;
    totalRevenue: number;
    totalRevenueTrend: number;
  };
}

export function KPICards({ metrics }: KPICardsProps) {
  const kpis = [
    {
      title: 'Occupancy',
      value: `${metrics.occupancy}%`,
      trend: metrics.occupancyTrend,
      icon: Building2,
    },
    {
      title: 'ADR',
      value: `$${metrics.adr.toFixed(2)}`,
      trend: metrics.adrTrend,
      icon: BedDouble,
    },
    {
      title: 'RevPAR',
      value: `$${metrics.revpar.toFixed(2)}`,
      trend: metrics.revparTrend,
      icon: TrendingUp,
    },
    {
      title: 'Revenue Today',
      value: `$${metrics.totalRevenue.toLocaleString()}`,
      trend: metrics.totalRevenueTrend,
      icon: CheckCircle, // Alternatively could use a coin/dollar icon
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi) => (
        <Card key={kpi.title} className="bg-card border-border/50 rounded-[1.25rem] shadow-sm relative overflow-hidden transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2 pt-6 px-6">
            <CardTitle className="text-sm font-medium text-slate-400">
              {kpi.title}
            </CardTitle>
            <kpi.icon className="h-5 w-5 text-slate-500 stroke-[1.5]" />
          </CardHeader>
          <CardContent className="px-6 pb-6 pt-2">
            <div className="text-[1.75rem] font-sans font-bold text-white tracking-tight leading-none">{kpi.value}</div>
            <p className="mt-3 flex items-center text-xs">
              {kpi.trend > 0 ? (
                <span className="text-emerald-400 flex items-center font-medium">
                  <ArrowUpRight className="mr-0.5 h-3.5 w-3.5" />
                  {Math.abs(kpi.trend)}%
                </span>
              ) : (
                <span className="text-rose-400 flex items-center font-medium">
                  <ArrowDownRight className="mr-0.5 h-3.5 w-3.5" />
                  {Math.abs(kpi.trend)}%
                </span>
              )}
              <span className="text-slate-500 ml-1.5">vs last week</span>
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
