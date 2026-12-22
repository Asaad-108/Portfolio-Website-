"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Code2,
  Compass,
} from "lucide-react";
import {
  experienceData,
  type ExperienceTrack,
} from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SafeLink } from "@/components/ui/SafeLink";
import { cn } from "@/lib/utils";

const trackStyles: Record<
  ExperienceTrack,
  { icon: typeof Code2; badge: string; dot: string }
> = {
  founder: {
    icon: Compass,
    badge:
      "border-accent-violet/30 bg-accent-violet/10 text-accent-violet",
    dot: "bg-accent-violet",
  },
  business: {
    icon: Briefcase,
    badge: "border-accent-blue/30 bg-accent-blue/10 text-accent-blue",
    dot: "bg-accent-blue",
  },
  engineering: {
    icon: Code2,
    badge: "border-border-strong bg-bg-elevated text-text-primary",
    dot: "bg-accent-blue",
  },
};

export function ExperienceTimeline() {
  const [expandedIds, setExpandedIds] = useState<string[]>([
    "devaosis",
    "assertsoft",
    "aiformax",
  ]);
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = expandedIds.length === experienceData.length;

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(experienceData.map((item) => item.id));
    }
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-border-subtle bg-bg-primary py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div id="experience-heading">
            <SectionHeading
              index="02"
              eyebrow="Experience"
              title="From engineering execution to business building."
              description="An interactive record of software engineering roles, business development involvement, and entrepreneurial leadership."
            />
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-card px-4 py-2 font-mono text-xs font-medium text-text-secondary transition-colors hover:border-border-accent hover:text-text-primary"
          >
            {allExpanded ? "Collapse all" : "Expand all"}
          </button>
        </div>

        <div ref={containerRef} className="relative mt-14">
          {/* Base timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-border-subtle md:left-6"
          />

          {/* Scroll-linked animated progress line */}
          {!prefersReducedMotion ? (
            <motion.div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-4 w-px origin-top md:left-6"
              style={{
                scaleY: lineScaleY,
                backgroundImage: "var(--accent-gradient)",
              }}
            />
          ) : null}

          <ol className="space-y-6">
            {experienceData.map((item) => {
              const isExpanded = expandedIds.includes(item.id);
              const style = trackStyles[item.track];
              const Icon = style.icon;
              const panelId = `experience-panel-${item.id}`;
              const triggerId = `experience-trigger-${item.id}`;

              return (
                <li key={item.id} className="relative pl-12 md:pl-16">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-6 left-[11px] flex h-2.5 w-2.5 items-center justify-center rounded-full ring-4 ring-bg-primary md:left-[19px]",
                      style.dot
                    )}
                  />

                  <article className="surface-card surface-card-interactive overflow-hidden rounded-2xl">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase",
                              style.badge
                            )}
                          >
                            <Icon className="h-3 w-3" aria-hidden="true" />
                            {item.trackLabel}
                          </span>
                          <span className="font-mono text-xs text-text-muted">
                            {item.duration}
                          </span>
                        </div>

                        <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="font-display text-xl font-semibold text-text-primary sm:text-2xl">
                            {item.organization}
                          </h3>
                          <span className="text-sm font-medium text-text-secondary sm:text-base">
                            {item.position}
                          </span>
                        </div>

                        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-text-muted sm:text-[15px]">
                          {item.summary}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-secondary transition-transform duration-200",
                          isExpanded && "rotate-180 border-border-accent text-accent-blue"
                        )}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.26,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-border-subtle px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
                            <div className="grid gap-6 lg:grid-cols-12">
                              <div className="lg:col-span-7">
                                <h4 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-text-muted">
                                  Responsibilities &amp; Focus
                                </h4>
                                <ul className="mt-3 space-y-2.5">
                                  {item.responsibilities.map((entry) => (
                                    <li
                                      key={entry}
                                      className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue"
                                      />
                                      <span>{entry}</span>
                                    </li>
                                  ))}
                                </ul>

                                {item.note ? (
                                  <p className="mt-4 rounded-lg border border-border-subtle bg-bg-primary/70 px-3.5 py-2.5 font-mono text-[11px] text-text-muted">
                                    Note: {item.note}
                                  </p>
                                ) : null}
                              </div>

                              <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                                <div>
                                  <h4 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-text-muted">
                                    {item.track === "engineering"
                                      ? "Technical Stack"
                                      : "Key Areas"}
                                  </h4>
                                  <div className="mt-3 flex flex-wrap gap-2">
                                    {item.skills.map((skill) => (
                                      <span
                                        key={skill}
                                        className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                                      >
                                        {skill}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                {item.featuredProduct ? (
                                  <div className="rounded-xl border border-accent-blue/25 bg-accent-blue/5 p-4">
                                    <p className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-accent-blue">
                                      Featured Product
                                    </p>
                                    <p className="mt-1 font-display text-base font-semibold text-text-primary">
                                      {item.featuredProduct.name}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-text-muted">
                                      {item.featuredProduct.description}
                                    </p>
                                    <SafeLink
                                      href={item.featuredProduct.url}
                                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-blue transition-opacity hover:opacity-80"
                                    >
                                      <span>tailoring.assersoft.com</span>
                                      <ArrowUpRight
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                    </SafeLink>
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
