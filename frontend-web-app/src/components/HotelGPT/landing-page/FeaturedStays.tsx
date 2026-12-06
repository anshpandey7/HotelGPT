import { Star } from "lucide-react";

import chalet from "@/assets/stay-chalet.jpg";
import desert from "@/assets/stay-desert.jpg";
import pool from "@/assets/stay-pool.jpg";
import suite from "@/assets/stay-suite.jpg";

import { Reveal } from "./Reveal";

const stays = [
  { img: suite, name: "The Meridian Loft", place: "Lisbon, Portugal", price: 184, rating: 4.9 },
  { img: pool, name: "Cliffside Azure", place: "Amalfi, Italy", price: 342, rating: 4.8 },
  { img: chalet, name: "Nordlys Chalet", place: "Zermatt, Switzerland", price: 276, rating: 4.9 },
  { img: desert, name: "Riad Amber Court", place: "Marrakesh, Morocco", price: 129, rating: 4.7 },
];

export function FeaturedStays() {
  return (
    <section id="stays" className="mx-auto max-w-7xl px-6 py-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.35em] text-primary uppercase">Handpicked</p>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Stays worth the trip</h2>
        </div>
        <a href="#stays" className="text-sm text-foreground/70 underline-offset-4 hover:underline">
          Browse all 12,400 hotels
        </a>
      </Reveal>

      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stays.map((stay, index) => (
          <Reveal as="li" key={stay.name} delay={index * 110} className="group">
            <div
              className="overflow-hidden rounded-3xl border border-border bg-card"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={stay.img.src}
                  alt={stay.name}
                  loading="lazy"
                  width={1200}
                  height={1500}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <span className="absolute top-4 left-4 flex items-center gap-1 rounded-full bg-background/70 px-3 py-1 text-xs backdrop-blur">
                  <Star className="h-3 w-3 text-primary" fill="currentColor" />
                  {stay.rating}
                </span>
              </div>
              <div className="space-y-1 p-5">
                <h3 className="font-display text-lg font-semibold">{stay.name}</h3>
                <p className="text-sm text-muted-foreground">{stay.place}</p>
                <p className="pt-2 text-sm">
                  <span className="font-display text-xl font-bold text-primary">${stay.price}</span>
                  <span className="text-muted-foreground"> / night</span>
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}