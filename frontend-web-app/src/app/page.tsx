"use client";

import { Deals } from "@/components/HotelGPT/landing-page/Deals";
import { Destinations } from "@/components/HotelGPT/landing-page/Destinations";
import { Experience } from "@/components/HotelGPT/landing-page/Experience";
import { FeaturedStays } from "@/components/HotelGPT/landing-page/FeaturedStays";
import { GuestReviewsGlobe } from "@/components/HotelGPT/landing-page/GuestReviewsGlobe";
import { Hero } from "@/components/HotelGPT/landing-page/Hero";
import { SiteFooter } from "@/components/HotelGPT/landing-page/SiteFooter";
import { SiteNav } from "@/components/HotelGPT/landing-page/SiteNav";
import { Testimonials } from "@/components/HotelGPT/landing-page/Testimonials";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <FeaturedStays />
        <Experience />
        <GuestReviewsGlobe />
        <Destinations />
        <Deals />
        <Testimonials />
      </main>
      <SiteFooter />
    </div>
  );
}
