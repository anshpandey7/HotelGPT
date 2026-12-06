"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CalendarDays, Plus, Search, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { reservationService, Reservation } from '@/lib/api/reservationService';
import Link from 'next/link';

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    setLoading(true);
    const data = await reservationService.getReservations();
    setReservations(data);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this reservation?')) {
      await reservationService.deleteReservation(id);
      loadReservations();
    }
  };

  const filteredReservations = reservations.filter(r => 
    r.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-foreground drop-shadow-sm">Reservations</h1>
          <p className="text-foreground/60 mt-1">Manage room bookings and availability calendar.</p>
        </div>
        <Link href="/reservations/create">
          <Button className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_oklch(var(--primary)/0.2)]">
            <Plus className="h-4 w-4" />
            New Reservation
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-48 lg:h-64 rounded-[1.25rem] overflow-hidden shadow-sm">
        <div className="relative h-full w-full group overflow-hidden rounded-[1.25rem]">
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
          <img src="/hotel-images/suite.png" alt="Luxurious Suite" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute bottom-4 left-4 z-20">
            <p className="text-white font-display font-medium text-lg drop-shadow-md">Premium Suites</p>
          </div>
        </div>
        <div className="relative h-full w-full group overflow-hidden rounded-[1.25rem]">
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
          <img src="/hotel-images/pool.png" alt="Infinity Pool" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute bottom-4 left-4 z-20">
            <p className="text-white font-display font-medium text-lg drop-shadow-md">Infinity Pool</p>
          </div>
        </div>
        <div className="relative h-full w-full group overflow-hidden rounded-[1.25rem]">
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
          <img src="/hotel-images/lobby.png" alt="Grand Lobby" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute bottom-4 left-4 z-20">
            <p className="text-white font-display font-medium text-lg drop-shadow-md">Grand Lobby</p>
          </div>
        </div>
      </div>

      <Card className="bg-card border-border/50 rounded-[1.25rem] shadow-sm">
        <CardHeader className="border-b border-border/50 pb-4">
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2 text-foreground font-display text-lg">
              <CalendarDays className="h-5 w-5 text-primary drop-shadow-[0_0_5px_var(--color-primary)]" />
              Booking Management
            </CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-foreground/50" />
              <Input 
                placeholder="Search by name or ID..." 
                className="pl-9 bg-white/5 border-border/50 text-foreground placeholder:text-foreground/40 focus-visible:ring-primary/50"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 text-center text-foreground/50">Loading reservations...</div>
          ) : filteredReservations.length === 0 ? (
            <div className="p-8 text-center text-foreground/50">No reservations found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-foreground/50 uppercase bg-white/5 border-b border-border/50">
                  <tr>
                    <th className="px-6 py-4 font-medium">Booking ID</th>
                    <th className="px-6 py-4 font-medium">Guest Name</th>
                    <th className="px-6 py-4 font-medium">Room Type</th>
                    <th className="px-6 py-4 font-medium">Dates</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Price</th>
                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {filteredReservations.map((res) => (
                    <tr key={res.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 font-medium text-primary">{res.id}</td>
                      <td className="px-6 py-4 text-foreground/90">{res.guestName}</td>
                      <td className="px-6 py-4 text-foreground/60">{res.roomType}</td>
                      <td className="px-6 py-4 text-foreground/60">
                        {res.checkIn} to {res.checkOut}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          res.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                          res.status === 'Pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                          res.status === 'Checked In' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                          'bg-white/5 text-foreground/60 border border-white/10'
                        }`}>
                          {res.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-foreground/90">₹{res.price.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(res.id)}>
                          <Trash2 className="h-4 w-4 text-rose-400" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
