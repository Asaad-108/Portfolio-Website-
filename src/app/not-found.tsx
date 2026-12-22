import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-bg-primary px-5 pt-24 pb-20">
      <div className="surface-card max-w-lg rounded-2xl p-8 text-center sm:p-10">
        <p className="font-mono text-xs font-medium tracking-[0.16em] uppercase text-accent-blue">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text-primary">
          This route does not exist.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-text-muted">
          The page you are looking for may have moved or is not part of this
          portfolio.
        </p>
        <Link
          href="/"
          className="accent-button mt-7 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </section>
  );
}
