import { Facebook, Instagram, Linkedin, Wind } from "lucide-react";

const columns = [
  {
    title: "Company",
    links: ["Services", "Work", "About", "Blog", "Contact"],
  },
];

const socials = [
  { label: "Instagram", icon: Instagram },
  { label: "Facebook", icon: Facebook },
  { label: "LinkedIn", icon: Linkedin },
];

export function Footer() {
  return (
    <footer id="footer" className="relative border-t border-border bg-background">
      <div className="pointer-events-none absolute inset-0 grid-tech opacity-15" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface">
                <Wind className="h-4.5 w-4.5 text-primary" strokeWidth={2.2} />
              </span>
              <span className="font-display text-lg font-extrabold">
                Ductwork<span className="text-primary">.</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A specialist web design and digital marketing studio building growth systems for
              heating, cooling and air quality companies.
            </p>
            <p className="mt-6 inline-flex rounded-full border border-heat/30 bg-heat/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-heat">
              Proud to work exclusively with HVAC businesses
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
              Follow
            </h3>
            <ul className="mt-5 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href="#top"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Ductwork Studio Ltd · Company No. 00000000 · Registered in England &amp; Wales</p>
          <ul className="flex gap-5">
            <li>
              <a href="#top" className="transition-colors hover:text-primary">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#top" className="transition-colors hover:text-primary">
                Terms
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
