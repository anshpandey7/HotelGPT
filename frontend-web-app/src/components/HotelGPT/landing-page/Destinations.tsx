import chalet from "@/assets/stay-chalet.jpg";
import desert from "@/assets/stay-desert.jpg";
import hero from "@/assets/hero-villa.jpg";
import pool from "@/assets/stay-pool.jpg";
import suite from "@/assets/stay-suite.jpg";

import { Reveal } from "./Reveal";

const destinations = [
  { name: "Amalfi Coast", hotels: 320, img: pool, span: "lg:col-span-2 lg:row-span-2" },
  { name: "Lisbon", hotels: 214, img: suite, span: "" },
  { name: "Zermatt", hotels: 96, img: chalet, span: "" },
  { name: "Marrakesh", hotels: 178, img: desert, span: "lg:col-span-2" },
];

export function Destinations() {
  return (
    <section id="destinations" className="mx-auto max-w-7xl px-6 py-28">
      <Reveal className="max-w-xl">
        <p className="text-xs tracking-[0.35em] text-primary uppercase">Destinations</p>
        <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          Where our guests are going next
        </h2>
      </Reveal>

      <div className="mt-14 grid auto-rows-[190px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {destinations.map((destination, index) => (
          <Reveal
            key={destination.name}
            delay={index * 120}
            variant="reveal-blur"
            className={`group relative overflow-hidden rounded-3xl border border-border ${destination.span}`}
          >
            <img
              src={destination.img.src}
              alt={destination.name}
              loading="lazy"
              width={1200}
              height={1500}
              className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
            />
            <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
            <div className="absolute bottom-5 left-5">
              <h3 className="font-display text-xl font-semibold">{destination.name}</h3>
              <p className="text-sm text-foreground/70">{destination.hotels} stays</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal
        variant="reveal-blur"
        className="relative mt-20 overflow-hidden rounded-[2rem] border border-border"
      >
        <img
          src={hero.src}
          alt="Luxury villa lit at night"
          loading="lazy"
          width={1920}
          height={1200}
          className="h-[340px] w-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <h3 className="max-w-xl font-display text-3xl font-bold sm:text-4xl">
            Your next stay is one sentence away
          </h3>
          <a
            href="#top"
            className="mt-6 inline-flex rounded-full px-7 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            style={{ backgroundImage: "var(--gradient-warm)", boxShadow: "var(--shadow-glow)" }}
          >
            Start searching
          </a>
        </div>
      </Reveal>
    </section>
  );
}