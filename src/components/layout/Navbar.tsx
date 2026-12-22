"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver !== "function") return;
    const ids = siteConfig.navLinks.map((link) =>
      link.href.replace("/#", "")
    );
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-200",
        scrolled
          ? "border-b border-border-subtle backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
      style={
        scrolled
          ? { backgroundColor: "var(--bg-glass)" }
          : undefined
      }
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand mark */}
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-text-primary transition-opacity hover:opacity-90"
          aria-label={`${siteConfig.name} — Home`}
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card font-display text-sm font-bold tracking-tight text-text-primary shadow-sm transition-colors group-hover:border-accent-blue/50"
          >
            MA
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight text-text-primary">
              {siteConfig.name}
            </span>
            <span className="mt-1 hidden font-mono text-[10px] tracking-[0.12em] uppercase text-text-muted sm:block">
              Eng · Founder · BD
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navLinks.map((link) => {
            const id = link.href.replace("/#", "");
            const isActive = activeSection === id;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-text-primary"
                    : "text-text-muted hover:text-text-primary"
                )}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-accent-blue"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="hidden items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-card px-4 py-2 text-sm font-medium text-text-primary transition-all hover:border-accent-blue/50 hover:text-accent-blue sm:inline-flex"
          >
            <span>Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-primary transition-colors hover:border-border-strong lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-border-subtle bg-bg-secondary px-5 pb-6 pt-3 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile primary navigation" className="flex flex-col gap-1">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-medium text-text-secondary transition-colors hover:bg-bg-elevated hover:text-text-primary"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-text-muted"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </nav>

            <div className="mt-4 border-t border-border-subtle pt-4">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="accent-button flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
