import { ArrowUpRight } from "lucide-react";

import { Reveal } from "./Reveal";

const deals = [
  {
    tag: "Save 30%",
    title: "Late summer city escapes",
    body: "Three nights or more in Lisbon, Seville and Porto through September.",
  },
  {
    tag: "Free breakfast",
    title: "Coastal long weekends",
    body: "Sea-view rooms with breakfast and late checkout included, no extra charge.",
  },
  {
    tag: "Members only",
    title: "First-snow chalet rates",
    body: "Early alpine openings priced before the December rush begins.",
  },
];

export function Deals() {
  return (
    <section id="deals" className="border-y border-border bg-surface/60">
      <div className="mx-auto max-w-7xl px-6 py-28">
        <Reveal className="max-w-xl">
          <p className="text-xs tracking-[0.35em] text-primary uppercase">Deals & Offers</p>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Rates that don't last long
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {deals.map((deal, index) => (
            <Reveal key={deal.title} delay={index * 120}>
              <a
                href="#deals"
                className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-card/70 p-7 transition-colors hover:border-primary/50"
              >
                <span className="w-fit rounded-full border border-primary/40 px-3 py-1 text-xs text-primary">
                  {deal.tag}
                </span>
                <div className="mt-10">
                  <h3 className="font-display text-2xl font-semibold">{deal.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{deal.body}</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm text-primary">
                  View offer
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}