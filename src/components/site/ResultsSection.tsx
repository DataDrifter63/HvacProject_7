import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { Counter, Reveal, SectionHeading, TechBackdrop } from "./primitives";

const metrics = [
  {
    value: 300,
    suffix: "%",
    label: "increase in organic enquiries",
    client: "Midlands HVAC Co.",
    tone: "cool",
  },
  {
    text: "First Page",
    label: "Google in 4 months",
    client: "Yorkshire Boiler Specialists",
    tone: "heat",
  },
  {
    value: 40,
    suffix: "",
    label: "new quote requests in first 30 days of ads",
    client: "London AC Installer",
    tone: "cool",
  },
] as const;

const testimonials = [
  {
    name: "James Whitfield",
    business: "Midlands HVAC Co.",
    quote:
      "They actually understood our service areas and the way homeowners search for boiler repairs. The enquiry quality changed within weeks.",
    result: "300% more organic enquiries",
    initials: "JW",
  },
  {
    name: "Sarah Doyle",
    business: "Yorkshire Boiler Specialists",
    quote:
      "First agency that didn't need HVAC explained to them. They planned the whole build around our winter demand peak.",
    result: "Page one in 4 months",
    initials: "SD",
  },
  {
    name: "Aaron Price",
    business: "London AC Installer",
    quote:
      "The new site plus their Google Ads gave us more commercial AC quotes in a month than the whole previous quarter.",
    result: "40 quotes in 30 days",
    initials: "AP",
  },
];

export function ResultsSection() {
  return (
    <section id="results" className="section-shell">
      <TechBackdrop />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Results"
          title={
            <>
              Real Results for <span className="text-gradient-cool">Real HVAC Companies</span>
            </>
          }
          subtitle="Sample case-study metrics from live HVAC engagements — easily swapped for your latest verified numbers."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {metrics.map((m, i) => (
            <Reveal key={m.client} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className={`group relative h-full overflow-hidden rounded-2xl border p-8 backdrop-blur-md ${
                  m.tone === "cool"
                    ? "border-primary/25 bg-primary/[0.04]"
                    : "border-heat/25 bg-heat/[0.04]"
                }`}
              >
                <div
                  className={`pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full blur-[80px] ${
                    m.tone === "cool" ? "bg-primary/15" : "bg-heat/15"
                  }`}
                />
                <p
                  className={`relative font-display text-5xl font-extrabold tracking-tight lg:text-6xl ${
                    m.tone === "cool" ? "text-primary" : "text-heat"
                  }`}
                >
                  {"value" in m ? <Counter to={m.value} suffix={m.suffix ?? ""} /> : m.text}
                </p>
                <p className="relative mt-3 text-sm leading-relaxed text-foreground/90">
                  {m.label}
                </p>
                <p className="relative mt-5 border-t border-border pt-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  — {m.client}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={0.1 + i * 0.08}>
              <motion.figure
                whileHover={{ y: -6 }}
                className="group relative flex h-full flex-col rounded-2xl border border-border bg-surface/55 p-7 backdrop-blur-md transition-colors hover:border-primary/40"
              >
                <Quote className="h-6 w-6 text-primary/60" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-sm font-bold text-primary"
                    aria-hidden
                  >
                    {t.initials}
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-semibold text-foreground">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.business}</span>
                  </span>
                </figcaption>
                <p className="mt-4 inline-flex w-fit rounded-full border border-heat/30 bg-heat/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-heat">
                  {t.result}
                </p>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
