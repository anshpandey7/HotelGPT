"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Bot, 
  MessageSquare, 
  CalendarDays, 
  Broom, 
  Wrench, 
  TrendingUp, 
  Users, 
  BarChart4, 
  Settings 
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'AI Workforce', href: '/workforce', icon: Bot },
  { name: 'Guest Experience', href: '/guests', icon: MessageSquare },
  { name: 'Reservations', href: '/reservations', icon: CalendarDays },
  { name: 'Bookings', href: '/bookings', icon: CalendarDays },
  { name: 'Housekeeping', href: '/housekeeping', icon: Broom },
  { name: 'Maintenance', href: '/maintenance', icon: Wrench },
  { name: 'Revenue', href: '/revenue', icon: TrendingUp },
  { name: 'Guest Intelligence', href: '/intelligence', icon: Users },
  { name: 'Analytics', href: '/analytics', icon: BarChart4 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
      <div className="flex grow flex-col gap-y-5 overflow-y-auto scrollbar-hide border-r border-border/50 bg-background px-4 pb-4">
        <div className="flex h-16 shrink-0 items-center justify-start mt-4 mb-2">
          <div className="flex items-center gap-2 px-2">
            <img 
              src="/logo.png" 
              alt="" 
              className="h-10 w-auto object-contain drop-shadow-md"
              onError={(e) => {
                const target = e.currentTarget;
                target.parentElement!.style.display = 'none';
                document.getElementById('sidebar-logo-fallback')?.classList.remove('hidden');
                document.getElementById('sidebar-logo-fallback')?.classList.add('flex');
              }}
            />
            <span className="text-xl font-display font-semibold tracking-tight text-white">HotelGPT</span>
          </div>
          <div id="sidebar-logo-fallback" className="hidden items-center gap-2 px-2">
            <div className="h-8 w-8 rounded-full border border-[#D4AF37]/30 flex items-center justify-center">
              <span className="text-[#D4AF37] font-display font-semibold text-lg">H</span>
            </div>
            <span className="text-xl font-display font-semibold tracking-tight text-white">HotelGPT</span>
          </div>
        </div>
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" className="-mx-2 space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className={cn(
                          isActive
                            ? 'bg-white/10 text-white shadow-sm'
                            : 'text-foreground/60 hover:text-foreground hover:bg-white/5',
                          'group flex items-center gap-x-3 rounded-xl p-2.5 text-sm leading-6 font-medium transition-all duration-200'
                        )}
                      >
                        <item.icon
                          className={cn(
                            isActive ? 'text-white' : 'text-foreground/40 group-hover:text-foreground/80',
                            'h-[18px] w-[18px] shrink-0'
                          )}
                          aria-hidden="true"
                        />
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
