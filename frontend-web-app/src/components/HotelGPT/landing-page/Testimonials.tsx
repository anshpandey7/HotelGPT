import { Quote } from "lucide-react";

import { Reveal } from "./Reveal";

const reviews = [
  {
    quote:
      "I typed 'quiet room, walkable old town, under 200' and the first result was the best hotel I've stayed in all year.",
    name: "Aditi Rao",
    trip: "Lisbon, 4 nights",
  },
  {
    quote:
      "The rate dropped twice after I booked and HotelGPT rebooked me both times without me asking.",
    name: "Marc Devlin",
    trip: "Amalfi, 6 nights",
  },
  {
    quote: "Finally a booking site that shows the room I'm actually getting, not a lobby photo.",
    name: "Sofia Lind",
    trip: "Zermatt, 3 nights",
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <Reveal className="max-w-xl">
        <p className="text-xs tracking-[0.35em] text-primary uppercase">Guests</p>
        <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          14,000 stays booked this month
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <Reveal key={review.name} delay={index * 130}>
            <figure className="h-full rounded-3xl border border-border bg-card/70 p-7">
              <Quote className="h-6 w-6 text-primary" />
              <blockquote className="mt-5 text-base leading-relaxed text-foreground/85">
                {review.quote}
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold">{review.name}</span>
                <span className="text-muted-foreground"> · {review.trip}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}