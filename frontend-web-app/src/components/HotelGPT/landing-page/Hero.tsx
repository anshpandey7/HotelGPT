"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CalendarDays, MapPin, Search, Users, Plus, Minus } from "lucide-react";
import { DateRange } from "react-day-picker";
import { useRouter } from "next/navigation";

import heroVilla from "@/assets/hero-villa.jpg";

import { Reveal, useScrollProgress } from "./Reveal";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

const POPULAR_CITIES = [
  "New York, USA",
  "London, UK",
  "Paris, France",
  "Tokyo, Japan",
  "Dubai, UAE",
  "Sydney, Australia",
  "Rome, Italy"
];

export function Hero() {
  const scrollY = useScrollProgress();
  const router = useRouter();

  const [location, setLocation] = useState("");
  const [date, setDate] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState({ adults: 2, children: 0, rooms: 1 });

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={heroVilla.src}
          alt="Glass villa glowing at night beside a reflecting infinity pool"
          width={1920}
          height={1200}
          className="h-full w-full object-cover will-change-transform"
          style={{
            transform: `translate3d(0, ${scrollY * 0.42}px, 0) scale(${1.12 + Math.min(scrollY / 1800, 0.28)})`,
          }}
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      </div>

      <h1
        aria-label="HotelGPT"
        className="pointer-events-none absolute inset-x-0 top-[13%] z-10 text-center font-display text-[19vw] leading-[0.8] font-bold select-none"
        style={{
          backgroundImage:
            "linear-gradient(to top, transparent, color-mix(in oklch, var(--foreground) 24%, transparent))",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          transform: `translate3d(${scrollY * 0.52}px, ${scrollY * -0.28}px, 0)`,
          opacity: Math.max(0, 1 - scrollY / 600),
        }}
      >
        HotelGPT
      </h1>

      <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end gap-6 px-6 pt-32 pb-8">
        <Reveal>
          <div className="inline-block animate-float">
            <p className="mb-4 text-xs tracking-[0.35em] text-primary uppercase font-medium">
              Great Stays, Worldwide
            </p>
          </div>
          <h2 className="max-w-2xl font-display text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
            Find Your Perfect Stay
            <br />
            at the Best Price
          </h2>
          <p className="mt-5 max-w-lg text-base text-foreground/70">
            Tell HotelGPT how you like to travel. We read thousands of rooms, rates and reviews and
            return the three you'll actually book.
          </p>
        </Reveal>

        <Reveal delay={140}>
          <form
            suppressHydrationWarning
            onSubmit={(event) => {
              event.preventDefault();
              router.push("/login");
            }}
            className="flex flex-col gap-3 rounded-3xl border border-border bg-card/60 p-3 backdrop-blur-xl lg:flex-row lg:items-center"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            {/* WHERE */}
            <Popover>
              <PopoverTrigger asChild>
                <button suppressHydrationWarning type="button" className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-2.5 transition-colors hover:bg-secondary/50 text-left">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="flex-1">
                    <span className="block text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Where</span>
                    <span className="w-full bg-transparent text-sm text-foreground outline-none block truncate">
                      {location || <span className="text-muted-foreground/70">Search hotel or city</span>}
                    </span>
                  </span>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-72 p-2 bg-card border-border/50 rounded-2xl shadow-xl backdrop-blur-xl" align="start">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-muted-foreground px-2 py-2 uppercase tracking-wider">Popular Cities</span>
                  {POPULAR_CITIES.map(city => (
                    <button 
                      key={city} 
                      onClick={() => setLocation(city)} 
                      className="text-left px-3 py-2.5 text-sm text-foreground hover:bg-white/10 rounded-xl transition-colors"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            <span className="hidden h-10 w-px bg-border lg:block" />

            {/* WHEN */}
            <Popover>
              <PopoverTrigger asChild>
                <button suppressHydrationWarning type="button" className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-2.5 transition-colors hover:bg-secondary/50 text-left">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  <span className="flex-1">
                    <span className="block text-[11px] tracking-[0.2em] text-muted-foreground uppercase">When</span>
                    <span className="w-full bg-transparent text-sm text-foreground outline-none block">
                      {date?.from ? (
                        date.to ? (
                          <>
                            {format(date.from, "LLL dd")} - {format(date.to, "LLL dd")}
                          </>
                        ) : (
                          format(date.from, "LLL dd")
                        )
                      ) : (
                        <span className="text-muted-foreground/70">Add dates</span>
                      )}
                    </span>
                  </span>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2 bg-card border-border/50 rounded-2xl shadow-xl backdrop-blur-xl" align="start">
                <Calendar 
                  mode="range" 
                  selected={date} 
                  onSelect={setDate}
                  defaultMonth={date?.from}
                  initialFocus 
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>

            <span className="hidden h-10 w-px bg-border lg:block" />

            {/* WHO */}
            <Popover>
              <PopoverTrigger asChild>
                <button suppressHydrationWarning type="button" className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-2.5 transition-colors hover:bg-secondary/50 text-left">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="flex-1">
                    <span className="block text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Who</span>
                    <span className="w-full bg-transparent text-sm text-foreground outline-none block">
                      {guests.adults + guests.children} guests, {guests.rooms} room{guests.rooms !== 1 ? 's' : ''}
                    </span>
                  </span>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-5 bg-card border-border/50 rounded-2xl flex flex-col gap-6 shadow-xl backdrop-blur-xl" align="start">
                {['adults', 'children', 'rooms'].map((type) => (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-base font-medium capitalize text-white">{type}</span>
                      {type === 'children' && <span className="text-sm text-slate-400">Ages 0-17</span>}
                      {type === 'adults' && <span className="text-sm text-slate-400">Ages 18 or above</span>}
                    </div>
                    <div className="flex items-center gap-4">
                      <button 
                        type="button" 
                        onClick={() => setGuests(prev => ({ ...prev, [type]: Math.max(type === 'children' ? 0 : 1, prev[type as keyof typeof guests] - 1) }))}
                        className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center hover:border-white/50 hover:bg-white/5 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={guests[type as keyof typeof guests] === (type === 'children' ? 0 : 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-4 text-center text-base font-medium text-white">{guests[type as keyof typeof guests]}</span>
                      <button 
                        type="button" 
                        onClick={() => setGuests(prev => ({ ...prev, [type]: prev[type as keyof typeof guests] + 1 }))}
                        className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center hover:border-white/50 hover:bg-white/5 text-white transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </PopoverContent>
            </Popover>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] ml-2"
              style={{ backgroundImage: "var(--gradient-warm)", boxShadow: "var(--shadow-glow)" }}
            >
              <Search className="h-4 w-4" />
              Search
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}