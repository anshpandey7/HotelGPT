"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Zap, Clock, ShieldCheck, Cpu, Activity, BarChart3, Settings2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const aiAgents = [
  { name: 'Aurora', role: 'Virtual Receptionist', status: 'Active', tasks: 1240, efficiency: 98.5, icon: <Bot className="h-8 w-8 text-primary drop-shadow-[0_0_5px_var(--color-primary)]" /> },
  { name: 'Optimus', role: 'Revenue Optimizer', status: 'Active', tasks: 85, efficiency: 99.2, icon: <Cpu className="h-8 w-8 text-emerald-400 drop-shadow-sm" /> },
  { name: 'Cleo', role: 'Guest Intelligence', status: 'Active', tasks: 412, efficiency: 96.8, icon: <ShieldCheck className="h-8 w-8 text-blue-400 drop-shadow-sm" /> },
  { name: 'Nova', role: 'Marketing Copilot', status: 'Idle', tasks: 24, efficiency: 95.0, icon: <Zap className="h-8 w-8 text-amber-400 drop-shadow-sm" /> },
];

export default function AIWorkforcePage() {
  const [selectedAgent, setSelectedAgent] = useState<typeof aiAgents[0] | null>(null);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-foreground drop-shadow-sm">AI Workforce</h1>
          <p className="text-foreground/60 mt-1">Monitor and configure your autonomous hotel agents.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_oklch(var(--primary)/0.2)]">Deploy New Agent</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {aiAgents.map((agent, i) => (
          <Card 
            key={i} 
            onClick={() => setSelectedAgent(agent)}
            className="bg-card border-border/50 rounded-[1.25rem] shadow-sm overflow-hidden relative group hover:shadow-[var(--shadow-glow)] transition-all duration-500 cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <CardHeader className="pb-4 relative z-10">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm group-hover:border-primary/30 transition-colors shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
                  {agent.icon}
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  agent.status === 'Active' ? 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 shadow-[0_0_10px_oklch(0.6_0.15_150_/_0.2)]' : 'bg-white/5 text-foreground/50 border border-white/10'
                }`}>
                  {agent.status}
                </span>
              </div>
              <CardTitle className="text-xl font-display text-foreground mt-4 drop-shadow-sm">{agent.name}</CardTitle>
              <p className="text-sm text-foreground/60">{agent.role}</p>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-4 pt-4 border-t border-border/50">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-foreground/50 flex items-center gap-1"><Clock className="h-3 w-3"/> Tasks Handled</span>
                  <span className="text-sm font-semibold text-foreground/90">{agent.tasks.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-foreground/50 flex items-center gap-1"><Zap className="h-3 w-3"/> Efficiency</span>
                  <span className="text-sm font-semibold text-emerald-400">{agent.efficiency}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Sheet open={!!selectedAgent} onOpenChange={(open) => !open && setSelectedAgent(null)}>
        <SheetContent className="w-[400px] sm:w-[540px] bg-card border-l-border/50 overflow-y-auto">
          {selectedAgent && (
            <>
              <SheetHeader className="pb-6 border-b border-white/5">
                <div className="flex items-center gap-4 mt-4">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
                    {selectedAgent.icon}
                  </div>
                  <div>
                    <SheetTitle className="text-2xl font-display text-white">{selectedAgent.name}</SheetTitle>
                    <SheetDescription className="text-slate-400">{selectedAgent.role}</SheetDescription>
                  </div>
                </div>
              </SheetHeader>
              
              <Tabs defaultValue="activity" className="mt-8">
                <TabsList className="grid w-full grid-cols-3 bg-white/5 border border-white/10 rounded-xl p-1 h-auto">
                  <TabsTrigger value="activity" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2 text-xs">
                    <Activity className="h-3.5 w-3.5 mr-2" /> Activity
                  </TabsTrigger>
                  <TabsTrigger value="performance" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2 text-xs">
                    <BarChart3 className="h-3.5 w-3.5 mr-2" /> Performance
                  </TabsTrigger>
                  <TabsTrigger value="settings" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2 text-xs">
                    <Settings2 className="h-3.5 w-3.5 mr-2" /> Settings
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="activity" className="mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-2">
                  <div className="space-y-6">
                    {[
                      { time: 'Just now', text: `Processed 4 new automated actions as ${selectedAgent.role}`, status: 'success' },
                      { time: '10 mins ago', text: 'Responded to incoming guest inquiry seamlessly', status: 'success' },
                      { time: '1 hour ago', text: 'Generated daily performance report summary', status: 'info' },
                      { time: '2 hours ago', text: 'Blocked on rate limits, automatically retried', status: 'error' },
                    ].map((log, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 shadow-[0_0_8px_currentColor] ${
                          log.status === 'success' ? 'bg-emerald-500' : log.status === 'error' ? 'bg-amber-500' : 'bg-blue-500'
                        }`} />
                        <div>
                          <p className="text-sm font-medium text-slate-300">{log.text}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{log.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="performance" className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-2">
                   <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                     <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Total Tasks (30d)</p>
                     <p className="text-2xl font-display font-bold text-white mt-1">{selectedAgent.tasks.toLocaleString()}</p>
                   </div>
                   <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                     <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Avg. Resolution Time</p>
                     <p className="text-2xl font-display font-bold text-white mt-1">1.2s</p>
                   </div>
                   <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                     <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Success Rate</p>
                     <p className="text-2xl font-display font-bold text-emerald-400 mt-1">{selectedAgent.efficiency}%</p>
                   </div>
                </TabsContent>

                <TabsContent value="settings" className="mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-2">
                  <div className="space-y-6 bg-white/5 p-5 rounded-xl border border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-sm font-medium text-slate-200">Auto-Approve Actions</Label>
                        <p className="text-[11px] text-slate-500 max-w-[200px]">Allow agent to execute tasks without human review.</p>
                      </div>
                      <Switch defaultChecked={selectedAgent.status === 'Active'} />
                    </div>
                    <div className="h-px bg-white/5 w-full" />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-sm font-medium text-slate-200">Critical Notifications</Label>
                        <p className="text-[11px] text-slate-500 max-w-[200px]">Ping manager when agent encounters an exception.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="h-px bg-white/5 w-full" />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-sm font-medium text-slate-200">Continuous Learning</Label>
                        <p className="text-[11px] text-slate-500 max-w-[200px]">Agent actively learns from corrected behaviors.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
