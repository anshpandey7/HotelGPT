import { BedDouble, ShieldCheck, Sparkles, Wallet } from "lucide-react";

import { Reveal } from "./Reveal";

const features = [
  {
    icon: Sparkles,
    title: "AI stay matching",
    body: "Describe the trip in your own words — HotelGPT ranks rooms by what you actually care about.",
  },
  {
    icon: Wallet,
    title: "Best price, tracked",
    body: "We watch your booking after you confirm and rebook it automatically when the rate drops.",
  },
  {
    icon: BedDouble,
    title: "Verified rooms",
    body: "Real photos, real floor sizes, real noise reports pulled from thousands of recent stays.",
  },
  {
    icon: ShieldCheck,
    title: "Free cancellation",
    body: "Flexible rates by default, plus 24/7 human support on every confirmed reservation.",
  },
];

const stats = [
  { value: "12.4K", label: "Curated hotels" },
  { value: "180+", label: "Destinations" },
  { value: "4.9/5", label: "Guest rating" },
  { value: "22%", label: "Average saving" },
];

export function Experience() {
  return (
    <section id="experience" className="border-y border-border bg-surface/60">
      <div className="mx-auto max-w-7xl px-6 py-28">
        <Reveal className="max-w-2xl">
          <p className="text-xs tracking-[0.35em] text-primary uppercase">Why HotelGPT</p>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Booking that thinks ahead of you
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 110}>
              <div className="h-full rounded-3xl border border-border bg-card/70 p-6 transition-colors hover:border-primary/40">
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-primary-foreground"
                  style={{ backgroundImage: "var(--gradient-warm)" }}
                >
                  <feature.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 90} className="text-center">
              <p className="font-display text-4xl font-bold text-primary">{stat.value}</p>
              <p className="mt-1 text-xs tracking-[0.2em] text-muted-foreground uppercase">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}