"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

import { TestimonialGlobe, type GlobeTestimonial } from "@/components/ui/testimonial-globe";
import { Reveal } from "./Reveal";

// Ordered east to west so autoplay turns the globe naturally.
export const TESTIMONIAL_GLOBE_REVIEWS: GlobeTestimonial[] = [
  {
    id: "london",
    quote:
      "Asked for a quiet courtyard room near Paddington under £220 and HotelGPT nailed it on the first try.",
    name: "Tom Whitfield",
    role: "4-night stay",
    company: "The Marylebone",
    city: "London",
    country: "GB",
    lat: 51.51,
    lng: -0.13,
    image:
      "https://cdn.21st.dev/assets/mirror/c7/c7c0ce8b744e9b0be993f4c77ca6a1fd143613009ac78d7259b1382f8f5d5ee7.jpg",
    rating: 5,
    tone: 1,
  },
  {
    id: "sao-paulo",
    quote:
      "Flight got delayed past midnight and the AI concierge arranged late check-in before we even landed.",
    name: "Renata Alves",
    role: "3-night stay",
    company: "Jardins Boutique",
    city: "São Paulo",
    country: "BR",
    lat: -23.55,
    lng: -46.63,
    image:
      "https://cdn.21st.dev/assets/mirror/16/16d32005c4f9f9dd69f5592556706adfe25e2390ef09620f58c75a579347fa12.jpg",
    rating: 5,
    tone: 2,
  },
  {
    id: "toronto",
    quote:
      "It flagged a construction zone next door to my first pick and matched me with a brighter corner suite instead.",
    name: "Claire Donovan",
    role: "5-night stay",
    company: "Yorkville House",
    city: "Toronto",
    country: "CA",
    lat: 43.65,
    lng: -79.38,
    image:
      "https://cdn.21st.dev/assets/mirror/04/048421df3dd90eb34a8ea8d887d0919a5cdd68d423e61f241838e08ea86bd4b8.jpg",
    rating: 5,
    tone: 3,
  },
  {
    id: "san-francisco",
    quote:
      "HotelGPT caught a $68/night rate drop two days after booking and automatically rebooked my room at the lower price.",
    name: "Daniel Ferreira",
    role: "2-night stay",
    company: "Embarcadero Loft",
    city: "San Francisco",
    country: "US",
    lat: 37.78,
    lng: -122.42,
    image:
      "https://cdn.21st.dev/assets/mirror/ca/ca3e4b8395345600b418e5e1c3071c2a2f20023935080f4bf1b4ec6aa1c4bf77.jpg",
    rating: 5,
    tone: 4,
  },
  {
    id: "sydney",
    quote:
      "No endless tabs or vague room photos. Every listing showed exact floor size, harbour light, and real guest notes.",
    name: "Ethan Cruz",
    role: "6-night stay",
    company: "Harbour View Suites",
    city: "Sydney",
    country: "AU",
    lat: -33.87,
    lng: 151.21,
    image:
      "https://cdn.21st.dev/assets/mirror/8d/8dfac02ac82a4da74a97aa7204ddeab94472747b4a5ca901b315fd3b5d0b0442.jpg",
    rating: 5,
    tone: 5,
  },
  {
    id: "seoul",
    quote:
      "Typed 'walkable to coffee spots, fast Wi-Fi, high floor' and booked in under three minutes.",
    name: "Jiho Shin",
    role: "4-night stay",
    company: "Seongsu Stay",
    city: "Seoul",
    country: "KR",
    lat: 37.57,
    lng: 126.98,
    image:
      "https://cdn.21st.dev/assets/mirror/6e/6e13bf20f9b06ba3ae6de1bba3c439c3a99c9ed4ad8b4fabaf49805e0e06ef3e.jpg",
    rating: 4,
    tone: 1,
  },
  {
    id: "singapore",
    quote:
      "Used it for a last-minute conference trip. Breakfast hours, airport transfer, and late checkout were all confirmed in one thread.",
    name: "Sophie Laurent",
    role: "3-night stay",
    company: "Marina Atelier",
    city: "Singapore",
    country: "SG",
    lat: 1.28,
    lng: 103.83,
    image:
      "https://cdn.21st.dev/assets/mirror/59/59102df0a316e3ddf2e8e5bf224d9811becc1b0597d06f8f2b138784b32c523d.jpg",
    rating: 5,
    tone: 2,
  },
  {
    id: "mumbai",
    quote:
      "Best sea-facing room rate I have ever booked, and free cancellation gave us complete flexibility when our dates shifted.",
    name: "Ananya Iyer",
    role: "4-night stay",
    company: "Colaba Heritage",
    city: "Mumbai",
    country: "IN",
    lat: 19.08,
    lng: 72.88,
    image:
      "https://cdn.21st.dev/assets/mirror/86/86d806620e25a037119ee9b6e966f759d993493ff9ecd0f7eff4528a9e28cb56.jpg",
    rating: 5,
    tone: 3,
  },
  {
    id: "nairobi",
    quote:
      "Needed reliable workspace and quiet nights before safari. The three curated matches saved hours of guesswork.",
    name: "Wanjiru Kamau",
    role: "2-night stay",
    company: "Westlands Terrace",
    city: "Nairobi",
    country: "KE",
    lat: -1.29,
    lng: 36.82,
    image:
      "https://cdn.21st.dev/assets/mirror/f1/f1f63b103464aaf5c485f9e9092eaf0fdb69610c97adba44174bf785f9297ba8.jpg",
    rating: 5,
    tone: 4,
  },
  {
    id: "cape-town",
    quote:
      "From mountain-view balconies to transparent pricing with zero surprise fees, this is how hotel booking should feel.",
    name: "Ruan Botha",
    role: "5-night stay",
    company: "Kloof Street Villa",
    city: "Cape Town",
    country: "ZA",
    lat: -33.93,
    lng: 18.42,
    image:
      "https://cdn.21st.dev/assets/mirror/63/6362e1daf50fa4afc2daba84126fac2688e782680bdfdd95462e25f7bc0d219d.jpg",
    rating: 4,
    tone: 5,
  },
];

export function GuestReviewsGlobe() {
  const router = useRouter();

  return (
    <Reveal>
      <TestimonialGlobe
        items={TESTIMONIAL_GLOBE_REVIEWS}
        eyebrow="Trusted on every continent"
        heading="What guests say, from where they stayed."
        caption="Spin the globe or select a pin to explore verified guest reviews across our curated properties."
        autoplay={true}
        interval={3500}
        className="py-16"
        action={
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
          >
            Find your stay
            <ArrowRight className="size-3.5" />
          </button>
        }
      />
    </Reveal>
  );
}
