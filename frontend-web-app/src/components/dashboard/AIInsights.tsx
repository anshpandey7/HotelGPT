"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Check, X, Pencil, Loader2 } from 'lucide-react';

interface Insight {
  id: number;
  agent: string;
  message: string;
  confidence: number;
  actionType: string;
}

interface AIInsightsProps {
  insights: Insight[];
}

export function AIInsights({ insights }: AIInsightsProps) {
  const [approvedIds, setApprovedIds] = useState<number[]>([]);
  const [loadingIds, setLoadingIds] = useState<number[]>([]);
  const [modifyingId, setModifyingId] = useState<number | null>(null);

  const handleApprove = (id: number) => {
    setLoadingIds(prev => [...prev, id]);
    setTimeout(() => {
      setLoadingIds(prev => prev.filter(i => i !== id));
      setApprovedIds(prev => [...prev, id]);
    }, 800);
  };

  return (
    <Card className="col-span-full lg:col-span-2 bg-card border-border/50 rounded-[1.25rem] shadow-sm relative overflow-hidden">
      <CardHeader className="pt-6 px-6 pb-2">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/5 rounded-xl border border-white/10 shadow-sm">
            <Sparkles className="h-4 w-4 text-slate-300 drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]" />
          </div>
          <div>
            <CardTitle className="text-base font-medium text-slate-300">AI Workforce Insights</CardTitle>
            <CardDescription className="text-sm text-slate-500 mt-0.5">Actionable recommendations from your agents</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-6 pb-6 pt-4">
        <div className="space-y-4">
          {insights.map((insight) => {
            const isApproved = approvedIds.includes(insight.id);
            const isLoading = loadingIds.includes(insight.id);
            const isModifying = modifyingId === insight.id;

            return (
              <div key={insight.id} className="p-4 rounded-xl bg-black/20 border border-white/5 hover:bg-black/30 transition-all duration-300 group/item">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[11px] font-medium px-2.5 py-0.5 bg-white/10 rounded-full text-slate-300 border border-white/5">
                    {insight.agent}
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {Math.round(insight.confidence * 100)}% Match
                  </span>
                </div>
                <p className="text-sm font-medium leading-relaxed mb-4 text-slate-300">
                  {insight.message}
                </p>
                
                {isModifying ? (
                  <div className="space-y-3 mt-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <textarea 
                      className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-slate-300 focus:outline-none focus:border-primary/50 resize-none h-24"
                      defaultValue={`Refine the recommendation: ${insight.message}`}
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => setModifyingId(null)} className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_oklch(var(--primary)/0.2)] h-8 text-xs">
                        Submit Revision
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => setModifyingId(null)} className="text-slate-400 hover:text-white hover:bg-white/5 h-8 text-xs">
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      onClick={() => handleApprove(insight.id)}
                      disabled={isApproved || isLoading}
                      className={`font-medium h-7 text-xs border-0 transition-all duration-300 ${
                        isApproved 
                          ? 'bg-emerald-500/10 text-emerald-400 opacity-100 hover:bg-emerald-500/10 cursor-default' 
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {isLoading ? (
                        <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                      ) : isApproved ? (
                        <Check className="h-3 w-3 mr-1 text-emerald-400" />
                      ) : (
                        <Check className="h-3 w-3 mr-1" />
                      )}
                      {isLoading ? 'Approving...' : isApproved ? 'Approved' : 'Approve'}
                    </Button>
                    
                    {!isApproved && (
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => setModifyingId(insight.id)}
                        disabled={isLoading}
                        className="text-slate-400 hover:text-white hover:bg-white/5 h-7 text-xs"
                      >
                        <Pencil className="h-3 w-3 mr-1" /> Modify
                      </Button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
