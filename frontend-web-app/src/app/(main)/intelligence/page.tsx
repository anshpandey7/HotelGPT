"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Star, Search, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';

const mockGuests: Array<{
  name: string;
  visits: number;
  sentiment: string;
  preference: string;
  status: string;
}> = [];

export default function GuestIntelligencePage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-foreground drop-shadow-sm">Guest Intelligence</h1>
          <p className="text-foreground/60 mt-1">AI-powered insights into guest preferences and sentiment.</p>
        </div>
      </div>

      <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm">
        <CardHeader className="border-b border-border/50 pb-4">
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2 text-foreground font-display text-lg">
              <Users className="h-5 w-5 text-primary drop-shadow-[0_0_5px_var(--color-primary)]" />
              Guest Profiles
            </CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-foreground/50" />
              <Input 
                placeholder="Search guests..." 
                className="pl-9 bg-white/5 border-border/50 text-foreground placeholder:text-foreground/40 focus-visible:ring-primary/50"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-foreground/50 uppercase bg-white/5 border-b border-border/50">
                <tr>
                  <th className="px-6 py-4 font-medium">Guest Name</th>
                  <th className="px-6 py-4 font-medium">Visits</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Known Preferences</th>
                  <th className="px-6 py-4 font-medium">AI Sentiment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {mockGuests.map((guest, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground/90">{guest.name}</td>
                    <td className="px-6 py-4 text-foreground/60">{guest.visits}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        guest.status === 'Elite' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                        guest.status === 'VIP' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                        'bg-white/5 text-foreground/60 border border-white/10'
                      }`}>
                        {guest.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-foreground/70">{guest.preference}</td>
                    <td className="px-6 py-4 flex items-center gap-2">
                       <Sparkles className="h-4 w-4 text-primary" />
                       <span className="text-primary/90">{guest.sentiment}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
