"use client";

import React, { useEffect, useState } from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import { auth, User } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export function Header() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const session = auth.getSession();
    if (session) {
      setUser(session);
    } else {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = async () => {
    await auth.logout();
    router.push('/login');
  };

  if (!user) return null;

  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-border/50 bg-background px-4 sm:gap-x-6 sm:px-6 lg:px-8">
      <button type="button" className="-m-2.5 p-2.5 text-slate-400 lg:hidden">
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Separator */}
      <div className="h-6 w-px bg-border/50 lg:hidden" aria-hidden="true" />

      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <form className="relative flex flex-1 items-center max-w-lg" action="#" method="GET">
          <label htmlFor="search-field" className="sr-only">
            Search
          </label>
          <div className="relative w-full">
            <Search
              className="pointer-events-none absolute inset-y-0 left-3 h-full w-4 text-foreground/40"
              aria-hidden="true"
            />
            <input
              id="search-field"
              className="block h-9 w-full rounded-md border border-white/5 bg-white/5 py-1.5 pl-10 pr-3 text-sm text-foreground placeholder:text-foreground/40 focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-colors"
              placeholder="Search guests, rooms, reservations (Ctrl+K)"
              type="search"
              name="search"
            />
          </div>
        </form>
        <div className="flex items-center gap-x-4 lg:gap-x-6 ml-auto">
          <button type="button" className="-m-2.5 p-2.5 text-foreground/60 hover:text-foreground relative transition-colors">
            <span className="sr-only">View notifications</span>
            <Bell className="h-5 w-5" aria-hidden="true" />
            <span className="absolute top-2.5 right-2.5 block h-2 w-2 rounded-full bg-primary ring-2 ring-background shadow-[0_0_10px_oklch(0.7_0.15_70_/_0.8)]" />
          </button>

          {/* Separator */}
          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-border/50" aria-hidden="true" />

          <div className="flex items-center gap-x-4">
            <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center">
              <span className="text-white font-medium text-sm">{user.name.charAt(0)}</span>
            </div>
            <div className="hidden lg:flex lg:flex-col lg:items-start">
              <span className="text-sm font-medium leading-6 text-foreground" aria-hidden="true">
                {user.name}
              </span>
              <span className="text-xs leading-4 text-foreground/50">{user.role}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="text-xs text-slate-400 hover:text-slate-200 underline"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
