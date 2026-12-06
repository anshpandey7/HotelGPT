import { Reveal } from "./Reveal";

const columns = [
  { title: "Explore", links: ["Hotels", "Destinations", "Deals & Offers", "Gift cards"] },
  { title: "Company", links: ["About", "Careers", "Press", "Partners"] },
  { title: "Support", links: ["Help centre", "Cancellation", "Contact us", "Privacy"] },
];

export function SiteFooter() {
  return (
    <footer id="signin" className="border-t border-border bg-surface/70">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <Reveal className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-display text-xl font-bold">
              Hotel<span className="text-primary">GPT</span>
            </p>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Smarter hotel search. Get rate drops, new openings and members-only offers in your
              inbox.
            </p>
            <form
              onSubmit={(event) => event.preventDefault()}
              className="mt-6 flex max-w-md items-center gap-2 rounded-full border border-border bg-card/70 p-1.5"
            >
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-muted-foreground/70"
              />
              <button
                type="submit"
                className="rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                style={{ backgroundImage: "var(--gradient-warm)" }}
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-xs tracking-[0.25em] text-primary uppercase">{column.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} HotelGPT. All rights reserved.</p>
          <p>Best price guarantee · Free cancellation · 24/7 support</p>
        </div>
      </div>
    </footer>
  );
}