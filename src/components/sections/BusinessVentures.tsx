import React from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Compass,
  ExternalLink,
} from "lucide-react";
import { venturesData } from "@/data/ventures";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SafeLink } from "@/components/ui/SafeLink";
import { cn } from "@/lib/utils";

export function BusinessVentures() {
  return (
    <section
      id="ventures"
      aria-labelledby="ventures-heading"
      className="relative border-t border-border-subtle bg-bg-primary py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div id="ventures-heading">
            <SectionHeading
              index="04"
              eyebrow="Business Ventures"
              title="Connecting technology with real business operations."
              description="Distinct involvement across business development at Assertsoft and founder-led problem solving at Devaosis."
            />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {venturesData.map((venture, idx) => {
            const isBlue = venture.themeAccent === "blue";
            const Icon = isBlue ? Briefcase : Compass;

            return (
              <Reveal key={venture.id} delay={idx * 0.08}>
                <article
                  className={cn(
                    "surface-card relative flex h-full flex-col overflow-hidden rounded-2xl p-7 sm:p-9",
                    isBlue
                      ? "hover:border-accent-blue/40"
                      : "hover:border-accent-violet/40"
                  )}
                >
                  {/* Distinct venture identity accent bar */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px]"
                    style={{
                      background: isBlue
                        ? "linear-gradient(90deg, var(--accent-blue), transparent 85%)"
                        : "linear-gradient(90deg, var(--accent-violet), transparent 85%)",
                    }}
                  />

                  {/* Subtle corner tone */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-55 blur-3xl"
                    style={{
                      backgroundColor: isBlue
                        ? "var(--accent-blue-soft)"
                        : "var(--accent-violet-soft)",
                    }}
                  />

                  <div className="relative flex flex-1 flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] font-medium tracking-[0.12em] uppercase",
                          isBlue
                            ? "border-accent-blue/30 bg-accent-blue/10 text-accent-blue"
                            : "border-accent-violet/30 bg-accent-violet/10 text-accent-violet"
                        )}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {venture.eyebrow}
                      </span>

                      <span className="font-mono text-xs text-text-muted">
                        {venture.period}
                      </span>
                    </div>

                    {/* Typographic identity (no invented logos) */}
                    <div className="mt-7 flex items-baseline gap-4">
                      <h3 className="font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-[2.15rem]">
                        {venture.name}
                      </h3>
                      <span
                        className={cn(
                          "font-mono text-[11px] uppercase tracking-[0.12em]",
                          isBlue ? "text-accent-blue" : "text-accent-violet"
                        )}
                      >
                        {venture.id === "devaosis" ? "Venture" : "BD Role"}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm font-semibold text-text-secondary">
                      {venture.role}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-[15px]">
                      {venture.description}
                    </p>

                    {/* Focus areas */}
                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {venture.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-2 rounded-lg border border-border-subtle bg-bg-primary/65 px-3 py-2.5 text-xs leading-snug text-text-secondary"
                        >
                          <Check
                            className={cn(
                              "mt-0.5 h-3.5 w-3.5 shrink-0",
                              isBlue ? "text-accent-blue" : "text-accent-violet"
                            )}
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Featured product (Assertsoft -> Tailoring ERP) */}
                    {venture.featuredProduct ? (
                      <div className="mt-7 rounded-xl border border-accent-blue/25 bg-bg-primary/80 p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-accent-blue">
                            {venture.featuredProduct.tagline}
                          </span>
                          <ExternalLink
                            className="h-3.5 w-3.5 text-accent-blue"
                            aria-hidden="true"
                          />
                        </div>
                        <h4 className="mt-1.5 font-display text-lg font-semibold text-text-primary">
                          {venture.featuredProduct.name}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-text-muted sm:text-sm">
                          {venture.featuredProduct.description}
                        </p>
                        <SafeLink
                          href={venture.featuredProduct.url}
                          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-accent-blue/40 bg-accent-blue/10 px-4 py-2 text-xs font-semibold text-accent-blue transition-colors hover:bg-accent-blue/15"
                        >
                          <span>{venture.featuredProduct.ctaLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </SafeLink>
                      </div>
                    ) : (
                      <div className="mt-7 rounded-xl border border-accent-violet/25 bg-bg-primary/80 p-5">
                        <span className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-accent-violet">
                          Core Approach
                        </span>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                          Focused on listening closely to business challenges,
                          scoping practical technology solutions, and delivering
                          dependable value without unnecessary complexity.
                        </p>
                      </div>
                    )}

                    <div className="mt-auto pt-5">
                      <p className="border-t border-border-subtle pt-4 font-mono text-[11px] text-text-muted">
                        {venture.disclaimer
                          ? `${venture.disclaimer} ${venture.verifiedLinkNote}`
                          : venture.verifiedLinkNote}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
