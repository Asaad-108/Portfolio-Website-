import React from "react";
import Image from "next/image";
import { GraduationCap, Layers, Lightbulb, Terminal } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const pillarIcons = [Terminal, Lightbulb, Layers];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-border-subtle bg-bg-secondary py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div id="about-heading">
                <SectionHeading
                  index="01"
                  eyebrow="About"
                  title="Engineering rigor paired with business clarity."
                />
              </div>

              {/* Personal graduation portrait */}
              <div className="surface-card mt-8 w-full max-w-sm overflow-hidden rounded-2xl p-2 lg:max-w-none">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-bg-elevated">
                  <Image
                    src="/images/muhammad-asaad-portrait.jpg"
                    alt="Portrait of Muhammad Asaad wearing his graduation cap and gown"
                    fill
                    sizes="(max-width: 1023px) 384px, 440px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Academic credential block */}
              <div className="surface-card mt-6 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-accent-blue/10 text-accent-blue">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-text-muted">
                      Education
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-text-primary">
                      {siteConfig.education.degree}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary">
                      {siteConfig.education.institution}
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-accent-blue">
                      {siteConfig.education.period}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="font-display text-xl font-medium leading-snug text-text-primary sm:text-2xl">
                {siteConfig.about.lead}
              </p>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-text-muted sm:text-base">
                {siteConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {siteConfig.about.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index] ?? Terminal;
                return (
                  <Reveal key={pillar.title} delay={0.08 + index * 0.06}>
                    <div className="surface-card surface-card-interactive h-full rounded-xl p-5">
                      <Icon
                        className="h-5 w-5 text-accent-blue"
                        aria-hidden="true"
                      />
                      <h3 className="mt-4 font-display text-sm font-semibold text-text-primary">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-text-muted">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
