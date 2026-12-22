"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Code2,
  Compass,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/data/site";

const POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribePointerQuery(callback: () => void) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mq = window.matchMedia(POINTER_QUERY);
  if (typeof mq.addEventListener !== "function") {
    return () => {};
  }
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerSnapshot(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(POINTER_QUERY).matches;
}

function getPointerServerSnapshot(): boolean {
  return false;
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const isPointerDevice = useSyncExternalStore(
    subscribePointerQuery,
    getPointerSnapshot,
    getPointerServerSnapshot
  );
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(35);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 24 });
  const [spotPos, setSpotPos] = useState({ x: 50, y: 35 });

  useEffect(() => {
    if (prefersReducedMotion || !isPointerDevice) return;
    const unsubX = smoothX.on("change", (x) =>
      setSpotPos((prev) => ({ x, y: prev.y }))
    );
    const unsubY = smoothY.on("change", (y) =>
      setSpotPos((prev) => ({ x: prev.x, y }))
    );
    return () => {
      unsubX();
      unsubY();
    };
  }, [prefersReducedMotion, isPointerDevice, smoothX, smoothY]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % siteConfig.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !isPointerDevice || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const xPct = ((event.clientX - rect.left) / rect.width) * 100;
    const yPct = ((event.clientY - rect.top) / rect.height) * 100;
    mouseX.set(Math.max(0, Math.min(100, xPct)));
    mouseY.set(Math.max(0, Math.min(100, yPct)));
  };

  const identityCards = [
    {
      icon: Code2,
      label: "Engineering",
      title: "Full-Stack & Mobile",
      detail: "Node.js, React, SQL, MongoDB, Android",
      accent: "var(--accent-blue)",
    },
    {
      icon: Compass,
      label: "Entrepreneurship",
      title: "Devaosis — Founder",
      detail: "Practical solutions for startups & businesses",
      accent: "var(--accent-violet)",
    },
    {
      icon: Briefcase,
      label: "Growth & Strategy",
      title: "Business Development",
      detail: "Client engagement & business digitalization",
      accent: "var(--accent-blue)",
    },
  ];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-x-clip pt-[92px] pb-16 sm:pt-[108px] lg:pb-24"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-90 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_38%,#000_45%,transparent_100%)]"
      />

      {/* Ambient dual-tone lighting & subtle mouse-responsive glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: isPointerDevice && !prefersReducedMotion
            ? `radial-gradient(680px circle at ${spotPos.x}% ${spotPos.y}%, var(--hero-glow-1), transparent 58%), radial-gradient(560px circle at ${100 - spotPos.x * 0.4}% 24%, var(--hero-glow-2), transparent 60%)`
            : `radial-gradient(620px circle at 22% 28%, var(--hero-glow-1), transparent 60%), radial-gradient(540px circle at 82% 22%, var(--hero-glow-2), transparent 62%)`,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Editorial Copy */}
          <div className="lg:col-span-8">
            {/* Availability + location strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card px-3.5 py-1.5 font-mono text-[11px] font-medium text-text-secondary shadow-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!prefersReducedMotion ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  ) : null}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{siteConfig.availability}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-text-muted">
                <MapPin className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
                {siteConfig.location}
              </span>
            </motion.div>

            {/* Name & dynamic role */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-1"
            >
              <span className="font-mono text-xs font-medium tracking-[0.18em] uppercase text-accent-blue">
                {siteConfig.name}
              </span>
              <span className="hidden h-3 w-px bg-border-strong sm:inline-block" aria-hidden="true" />
              <div
                className="relative inline-flex h-6 min-w-[240px] items-center overflow-hidden font-mono text-xs font-medium tracking-[0.08em] uppercase text-text-muted"
                aria-live="polite"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={siteConfig.rotatingRoles[roleIndex]}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="whitespace-nowrap"
                  >
                    {siteConfig.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Main Oversized Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-[clamp(2.45rem,5.6vw,4.65rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-text-primary"
            >
              I Build Digital Products{" "}
              <span className="gradient-text">That Move Businesses</span>{" "}
              Forward.
            </motion.h1>

            {/* Supporting Headline */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg lg:text-[1.16rem]"
            >
              {siteConfig.supportingHeadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/#projects"
                className="accent-button inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold"
              >
                <span>Explore My Work</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-bg-card px-6 py-3.5 text-sm font-semibold text-text-primary transition-all hover:border-accent-blue/60 hover:text-accent-blue"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          {/* Structured Identity Matrix */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="surface-card relative overflow-hidden rounded-2xl p-6">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px]"
                style={{ backgroundImage: "var(--accent-gradient)" }}
              />
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-text-muted">
                  Identity Snapshot
                </span>
                <span className="font-mono text-[11px] text-accent-blue">
                  BSCS · 2022–2026
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {identityCards.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-bg-primary/65 p-3.5 transition-colors hover:border-border-strong"
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-card"
                        style={{ color: item.accent }}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-text-muted">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-text-primary">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-text-muted">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4 font-mono text-[11px] text-text-muted">
                <span>University of Central Punjab</span>
                <Link
                  href="/#experience"
                  className="inline-flex items-center gap-1 text-text-primary transition-colors hover:text-accent-blue"
                >
                  <span>Timeline</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Minimal scroll cue */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 hidden items-center gap-3 lg:flex"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase text-text-muted transition-colors hover:text-text-primary"
            aria-label="Scroll to About section"
          >
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-border-strong p-1.5">
              <motion.span
                aria-hidden="true"
                className="h-1.5 w-1 rounded-full bg-accent-blue"
                animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
            <span>Scroll to explore</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
