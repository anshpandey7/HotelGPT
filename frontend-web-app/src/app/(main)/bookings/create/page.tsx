"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { reservationService } from '@/lib/api/reservationService';
import { useRouter } from 'next/navigation';
import { CalendarDays, User, CreditCard } from 'lucide-react';
import Link from 'next/link';

export default function CreateReservationPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    guestName: '',
    roomType: 'Standard Room',
    checkIn: '',
    checkOut: '',
    price: 15000
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await reservationService.createReservation(formData);
    setLoading(false);
    router.push('/reservations');
  };

  return (
    <div className="flex flex-col gap-8 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Create Reservation</h1>
        <p className="text-slate-400 mt-1">Book a new room for a guest.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader className="border-b border-slate-800 pb-4 mb-6">
            <CardTitle className="text-lg text-white">Reservation Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <User className="h-4 w-4" /> Guest Name
              </label>
              <Input 
                required 
                placeholder="Enter full name" 
                value={formData.guestName}
                onChange={e => setFormData({...formData, guestName: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <CalendarDays className="h-4 w-4" /> Room Type
              </label>
              <select 
                className="flex h-10 w-full rounded-md border border-slate-800 bg-slate-900/50 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                value={formData.roomType}
                onChange={e => setFormData({...formData, roomType: e.target.value})}
              >
                <option value="Standard Room">Standard Room</option>
                <option value="Deluxe Suite">Deluxe Suite</option>
                <option value="Ocean View">Ocean View</option>
                <option value="Executive Suite">Executive Suite</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Check In</label>
                <Input 
                  type="date" 
                  required 
                  value={formData.checkIn}
                  onChange={e => setFormData({...formData, checkIn: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Check Out</label>
                <Input 
                  type="date" 
                  required 
                  value={formData.checkOut}
                  onChange={e => setFormData({...formData, checkOut: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <CreditCard className="h-4 w-4" /> Price (₹)
              </label>
              <Input 
                type="number" 
                required 
                value={formData.price}
                onChange={e => setFormData({...formData, price: Number(e.target.value)})}
              />
            </div>
            
            <div className="pt-6 flex justify-end gap-4 border-t border-slate-800">
              <Link href="/reservations">
                <Button type="button" variant="ghost">Cancel</Button>
              </Link>
              <Button type="submit" disabled={loading}>
                {loading ? 'Processing...' : 'Confirm Booking'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
