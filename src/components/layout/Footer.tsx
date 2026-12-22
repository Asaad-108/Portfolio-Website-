import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SafeLink } from "@/components/ui/SafeLink";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-text-primary"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card font-display text-sm font-bold tracking-tight">
                MA
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-text-muted">
              {siteConfig.roleLine}. Combining software engineering, product
              thinking, and business development to build digital products that
              move businesses forward.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
              <span>{siteConfig.location}</span>
            </p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-text-muted">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary transition-colors hover:text-accent-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact column */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-text-muted">
              Direct Channels
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <SafeLink
                  href={siteConfig.emailHref}
                  className="inline-flex items-center gap-2.5 text-text-secondary transition-colors hover:text-accent-blue"
                >
                  <Mail className="h-4 w-4 text-text-muted" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </SafeLink>
              </li>
              <li>
                <SafeLink
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2.5 text-text-secondary transition-colors hover:text-accent-blue"
                >
                  <Phone className="h-4 w-4 text-text-muted" aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </SafeLink>
              </li>
              <li className="flex items-center gap-3 pt-1">
                <SafeLink
                  href={siteConfig.social.linkedin}
                  aria-label="Muhammad Asaad on LinkedIn"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-card px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-accent hover:text-text-primary"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </SafeLink>
                <SafeLink
                  href={siteConfig.social.github}
                  aria-label="Muhammad Asaad on GitHub"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-card px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-accent hover:text-text-primary"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </SafeLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="font-mono">
            Engineered with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
