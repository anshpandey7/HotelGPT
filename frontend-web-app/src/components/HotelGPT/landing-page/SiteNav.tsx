import { useEffect, useState } from "react";
import { UserRound } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import logo from "@/assets/hotelgpt-logo.png";

const links = [
  { label: "Explore Hotels", href: "#stays" },
  { label: "Deals & Offers", href: "#deals" },
  { label: "Destinations", href: "#destinations" },
  { label: "Experience", href: "#experience" },
];

export function SiteNav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid ? "bg-background/80 backdrop-blur-xl border-b border-border" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5 font-display text-base font-bold tracking-tight">
          <img src={logo.src} alt="HotelGPT logo" className="h-9 w-9 shrink-0 object-contain" />
          <span>
            Hotel<span className="text-primary">GPT</span>
          </span>
        </a>

        <nav className="hidden items-center gap-3 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative rounded-full px-4 py-2 text-sm text-foreground/75 transition-colors duration-300 hover:text-foreground"
            >
              <span
                className="pointer-events-none absolute inset-0 rounded-full border border-white/0 opacity-0 transition-opacity duration-300 group-hover:border-white/15 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(1 0 0 / 0.12), oklch(1 0 0 / 0.04))",
                  backdropFilter: "blur(12px) saturate(160%)",
                  boxShadow:
                    "inset 0 1px 1px oklch(1 0 0 / 0.18), 0 8px 24px -10px oklch(0 0 0 / 0.5)",
                }}
              />
              <span className="relative z-10">{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-full px-4 py-2 text-sm text-foreground/80 transition-colors hover:text-foreground sm:inline-flex"
          >
            Sign Up
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            style={{ backgroundImage: "var(--gradient-warm)", boxShadow: "var(--shadow-glow)" }}
          >
            <UserRound className="h-4 w-4" />
            Sign In
          </Link>
        </div>
      </div>
    </header>
  );
}