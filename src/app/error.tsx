"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error("Application error boundary caught:", error);
    }
  }, [error]);

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-bg-primary px-5 pt-24 pb-20">
      <div className="surface-card max-w-lg rounded-2xl p-8 text-center sm:p-10">
        <p className="font-mono text-xs font-medium tracking-[0.16em] uppercase text-accent-blue">
          Unexpected Error
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text-primary">
          Something interrupted this view.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-text-muted">
          No sensitive data was exposed. You can try reloading this section or
          return safely to the homepage.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="accent-button inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-bg-card px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent-blue hover:text-accent-blue"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
