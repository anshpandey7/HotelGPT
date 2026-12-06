"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Broom, Search, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';

const mockRooms: Array<{
  id: string;
  type: string;
  status: string;
  assignedTo: string;
  priority: string;
}> = [
  { id: '104', type: 'Standard Room', status: 'Clean', assignedTo: 'Maria Lopez', priority: 'Normal' },
  { id: '201', type: 'Deluxe Suite', status: 'Needs Cleaning', assignedTo: 'Elena Rostova', priority: 'Urgent' },
  { id: '208', type: 'Standard Room', status: 'In Progress', assignedTo: 'Carlos Mendez', priority: 'High' },
  { id: '305', type: 'Ocean View', status: 'Needs Cleaning', assignedTo: 'Priya Nair', priority: 'High' },
  { id: '315', type: 'Standard Room', status: 'Clean', assignedTo: 'David Kim', priority: 'Normal' },
  { id: '402', type: 'Deluxe Suite', status: 'Needs Cleaning', assignedTo: 'Maria Lopez', priority: 'Urgent' },
  { id: '410', type: 'Executive Suite', status: 'In Progress', assignedTo: 'Elena Rostova', priority: 'High' },
  { id: '414', type: 'Ocean View', status: 'Clean', assignedTo: 'Carlos Mendez', priority: 'Normal' },
  { id: '501', type: 'Penthouse Suite', status: 'In Progress', assignedTo: 'Priya Nair', priority: 'Urgent' },
  { id: '506', type: 'Executive Suite', status: 'Needs Cleaning', assignedTo: 'David Kim', priority: 'Normal' },
];

export default function HousekeepingPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRooms = mockRooms.filter(r => 
    r.id.includes(searchTerm) || r.assignedTo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-foreground drop-shadow-sm">Housekeeping</h1>
          <p className="text-foreground/60 mt-1">Manage room cleaning status and staff assignments.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-rose-400/10 rounded-xl border border-rose-400/20 shadow-[0_0_10px_rgba(244,63,94,0.1)]">
              <AlertCircle className="h-6 w-6 text-rose-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground/60">Needs Cleaning</p>
              <p className="text-2xl font-display font-bold text-foreground drop-shadow-sm">12</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-amber-400/10 rounded-xl border border-amber-400/20 shadow-[0_0_10px_rgba(251,191,36,0.1)]">
              <Clock className="h-6 w-6 text-amber-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground/60">In Progress</p>
              <p className="text-2xl font-display font-bold text-foreground drop-shadow-sm">4</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm hover:shadow-[var(--shadow-glow)] transition-all duration-500">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-emerald-400/10 rounded-xl border border-emerald-400/20 shadow-[0_0_10px_rgba(52,211,153,0.1)]">
              <CheckCircle2 className="h-6 w-6 text-emerald-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground/60">Cleaned Today</p>
              <p className="text-2xl font-display font-bold text-foreground drop-shadow-sm">28</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm">
        <CardHeader className="border-b border-border/50 pb-4">
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2 text-foreground font-display text-lg">
              <Broom className="h-5 w-5 text-primary drop-shadow-[0_0_8px_var(--color-primary)]" />
              Room Status
            </CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-foreground/50" />
              <Input 
                placeholder="Search room or staff..." 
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
                  <th className="px-6 py-4 font-medium">Room</th>
                  <th className="px-6 py-4 font-medium">Type</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Assigned To</th>
                  <th className="px-6 py-4 font-medium">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filteredRooms.map((room) => (
                  <tr key={room.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground">{room.id}</td>
                    <td className="px-6 py-4 text-foreground/60">{room.type}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        room.status === 'Clean' ? 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20' :
                        room.status === 'In Progress' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' :
                        'bg-rose-400/10 text-rose-400 border border-rose-400/20'
                      }`}>
                        {room.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-foreground/70">{room.assignedTo}</td>
                    <td className="px-6 py-4">
                       <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        room.priority === 'Urgent' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/20' :
                        room.priority === 'High' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/20' :
                        'bg-white/5 text-foreground/50 border border-white/10'
                      }`}>
                        {room.priority}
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
