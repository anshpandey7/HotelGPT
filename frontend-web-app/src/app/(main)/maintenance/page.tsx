"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench, Search, Plus, AlertTriangle, PenTool } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const mockTickets: Array<{
  id: string;
  issue: string;
  location: string;
  category: string;
  status: string;
  priority: string;
  date: string;
}> = [];

export default function MaintenancePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTickets = mockTickets.filter(t => 
    t.issue.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-foreground drop-shadow-sm">Maintenance Hub</h1>
          <p className="text-foreground/60 mt-1">Manage and track property maintenance requests.</p>
        </div>
        <Button className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_oklch(var(--primary)/0.2)]">
          <Plus className="h-4 w-4" />
          New Ticket
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-rose-500/10 rounded-xl border border-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.1)]">
              <AlertTriangle className="h-6 w-6 text-rose-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground/60">Open Tickets</p>
              <p className="text-2xl font-display font-bold text-foreground drop-shadow-sm">15</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 shadow-[0_0_10px_oklch(var(--primary)/0.15)]">
              <PenTool className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground/60">In Progress</p>
              <p className="text-2xl font-display font-bold text-foreground drop-shadow-sm">8</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm">
        <CardHeader className="border-b border-border/50 pb-4">
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2 text-foreground font-display text-lg">
              <Wrench className="h-5 w-5 text-primary drop-shadow-[0_0_5px_var(--color-primary)]" />
              Active Tickets
            </CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-foreground/50" />
              <Input 
                placeholder="Search tickets..." 
                className="pl-9 bg-white/5 border-border/50 text-foreground placeholder:text-foreground/40 focus-visible:ring-primary/50"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-foreground/50 uppercase bg-white/5 border-b border-border/50">
                <tr>
                  <th className="px-6 py-4 font-medium">Ticket ID</th>
                  <th className="px-6 py-4 font-medium">Issue</th>
                  <th className="px-6 py-4 font-medium">Location</th>
                  <th className="px-6 py-4 font-medium">Category</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filteredTickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-primary">{ticket.id}</td>
                    <td className="px-6 py-4 text-foreground/90">{ticket.issue}</td>
                    <td className="px-6 py-4 text-foreground/60">{ticket.location}</td>
                    <td className="px-6 py-4 text-foreground/60">{ticket.category}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        ticket.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        ticket.status === 'In Progress' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                        'bg-white/5 text-foreground/60 border border-white/10'
                      }`}>
                        {ticket.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                       <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        ticket.priority === 'Urgent' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/20' :
                        ticket.priority === 'High' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/20' :
                        'bg-white/5 text-foreground/60 border border-white/10'
                      }`}>
                        {ticket.priority}
                      </span>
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
