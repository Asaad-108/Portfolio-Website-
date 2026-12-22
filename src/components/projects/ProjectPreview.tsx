import React from "react";
import type { ProjectPreviewVariant } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  variant: ProjectPreviewVariant;
  label: string;
  compact?: boolean;
  className?: string;
}

/**
 * Art-directed conceptual architectural visuals used in place of real screenshots.
 * Clearly labeled so visitors can distinguish conceptual previews from live app captures.
 */
export function ProjectPreview({
  variant,
  label,
  compact = false,
  className,
}: ProjectPreviewProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border-b border-border-subtle bg-bg-secondary",
        compact ? "aspect-[16/10]" : "aspect-[16/9]",
        className
      )}
    >
      {/* Subtle blueprint grid */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, var(--hero-glow-1), transparent 58%), radial-gradient(circle at 82% 85%, var(--hero-glow-2), transparent 58%)",
        }}
      />

      {/* Preview content per project */}
      <div className="relative flex h-full w-full items-center justify-center p-5 sm:p-7">
        {variant === "mashhoor" ? (
          <div className="w-full max-w-md rounded-xl border border-border-strong bg-bg-card/95 p-4 shadow-sm backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-border-subtle pb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-accent-blue/70" />
                <span className="h-2 w-2 rounded-full bg-accent-violet/60" />
                <span className="h-2 w-2 rounded-full bg-border-strong" />
              </div>
              <span className="font-mono text-[9px] tracking-[0.12em] uppercase text-text-muted">
                Campaign Studio
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-border-subtle bg-bg-primary p-2.5">
                <span className="block font-mono text-[9px] text-text-muted">
                  Discovery
                </span>
                <div className="mt-2 h-1.5 w-3/4 rounded-full bg-accent-blue/60" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-border-strong" />
              </div>
              <div className="rounded-lg border border-border-subtle bg-bg-primary p-2.5">
                <span className="block font-mono text-[9px] text-text-muted">
                  Campaigns
                </span>
                <div className="mt-2 h-1.5 w-2/3 rounded-full bg-accent-violet/60" />
                <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-border-strong" />
              </div>
              <div className="rounded-lg border border-border-subtle bg-bg-primary p-2.5">
                <span className="block font-mono text-[9px] text-text-muted">
                  Outreach
                </span>
                <div className="mt-2 h-1.5 w-4/5 rounded-full bg-accent-blue/50" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-border-strong" />
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between rounded-lg border border-border-subtle bg-bg-primary/80 px-3 py-2">
              <span className="font-mono text-[10px] text-text-secondary">
                Creator Match Flow
              </span>
              <span className="rounded bg-accent-blue/15 px-1.5 py-0.5 font-mono text-[9px] text-accent-blue">
                MERN · TS
              </span>
            </div>
          </div>
        ) : null}

        {variant === "resume-analyzer" ? (
          <div className="grid w-full max-w-md grid-cols-12 gap-3">
            <div className="col-span-5 rounded-xl border border-border-strong bg-bg-card/95 p-3.5 shadow-sm">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-text-muted">
                Resume Input
              </span>
              <div className="mt-3 space-y-2">
                <div className="h-2 w-4/5 rounded bg-text-primary/15" />
                <div className="h-1.5 w-full rounded bg-border-strong" />
                <div className="h-1.5 w-5/6 rounded bg-border-strong" />
                <div className="h-1.5 w-2/3 rounded bg-border-strong" />
                <div className="mt-3 h-1.5 w-3/4 rounded bg-accent-blue/50" />
                <div className="h-1.5 w-4/5 rounded bg-border-strong" />
              </div>
            </div>
            <div className="col-span-7 rounded-xl border border-border-strong bg-bg-card/95 p-3.5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-text-muted">
                  Evaluation Workflow
                </span>
                <span className="h-2 w-2 rounded-full bg-accent-violet" />
              </div>
              <div className="mt-3 space-y-2.5">
                {[
                  { name: "Role Fit", bar: "w-4/5", color: "bg-accent-blue" },
                  { name: "Skills Check", bar: "w-3/4", color: "bg-accent-violet" },
                  { name: "JD Alignment", bar: "w-2/3", color: "bg-accent-blue/70" },
                ].map((row) => (
                  <div key={row.name}>
                    <div className="flex justify-between font-mono text-[9px] text-text-muted">
                      <span>{row.name}</span>
                      <span>Parsed</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-bg-elevated">
                      <div className={cn("h-full rounded-full", row.bar, row.color)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {variant === "career-craft" ? (
          <div className="flex items-center justify-center gap-4">
            <div className="w-36 rounded-[1.35rem] border border-border-strong bg-bg-card/95 p-3 shadow-sm">
              <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-border-strong" />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-accent-blue">
                  Auth
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </div>
              <div className="mt-2.5 space-y-2">
                <div className="rounded-md border border-border-subtle bg-bg-primary p-2">
                  <div className="h-1.5 w-3/4 rounded bg-text-primary/20" />
                  <div className="mt-1 h-1 w-1/2 rounded bg-border-strong" />
                </div>
                <div className="rounded-md border border-border-subtle bg-bg-primary p-2">
                  <div className="h-1.5 w-2/3 rounded bg-accent-blue/50" />
                  <div className="mt-1 h-1 w-4/5 rounded bg-border-strong" />
                </div>
                <div className="rounded-md border border-border-subtle bg-bg-primary p-2">
                  <div className="h-1.5 w-4/5 rounded bg-accent-violet/45" />
                  <div className="mt-1 h-1 w-2/3 rounded bg-border-strong" />
                </div>
              </div>
            </div>
            <div className="hidden space-y-2 sm:block">
              <div className="rounded-lg border border-border-subtle bg-bg-card/90 px-3 py-2 font-mono text-[10px] text-text-secondary">
                Firebase Auth
              </div>
              <div className="rounded-lg border border-border-subtle bg-bg-card/90 px-3 py-2 font-mono text-[10px] text-text-secondary">
                Live Job Feed
              </div>
              <div className="rounded-lg border border-border-subtle bg-bg-card/90 px-3 py-2 font-mono text-[10px] text-accent-blue">
                Java · Android
              </div>
            </div>
          </div>
        ) : null}

        {variant === "facial-landmarks" ? (
          <div className="flex items-center justify-center gap-6">
            <svg
              viewBox="0 0 180 180"
              className="h-36 w-36 text-accent-blue sm:h-40 sm:w-40"
              aria-hidden="true"
            >
              {/* Bounding frame */}
              <rect
                x="18"
                y="18"
                width="144"
                height="144"
                rx="12"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeDasharray="6 4"
              />
              {/* Corner brackets */}
              <path
                d="M18 38V18H38M142 18H162V38M162 142V162H142M38 162H18V142"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              {/* Mesh lines */}
              <path
                d="M90 42 L60 66 L54 102 L72 132 L90 142 L108 132 L126 102 L120 66 Z"
                fill="currentColor"
                fillOpacity="0.06"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <path
                d="M66 78 L80 78 M100 78 L114 78 M90 78 L90 104 L82 108 M90 104 L98 108 M76 121 Q90 129 104 121"
                fill="none"
                stroke="var(--accent-violet)"
                strokeWidth="1.4"
              />
              {/* Landmark dots */}
              {[
                [90, 42],
                [60, 66],
                [120, 66],
                [54, 102],
                [126, 102],
                [72, 132],
                [108, 132],
                [90, 142],
                [66, 78],
                [73, 75],
                [80, 78],
                [100, 78],
                [107, 75],
                [114, 78],
                [90, 78],
                [90, 92],
                [90, 104],
                [82, 108],
                [98, 108],
                [76, 121],
                [90, 125],
                [104, 121],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="2.4"
                  fill={idx >= 8 && idx <= 13 ? "var(--accent-violet)" : "currentColor"}
                />
              ))}
            </svg>
            <div className="hidden space-y-2 font-mono text-[10px] sm:block">
              <div className="rounded-md border border-border-subtle bg-bg-card/90 px-2.5 py-1.5 text-text-secondary">
                frame_pipeline()
              </div>
              <div className="rounded-md border border-border-subtle bg-bg-card/90 px-2.5 py-1.5 text-accent-blue">
                cv2 · landmark_map
              </div>
              <div className="rounded-md border border-border-subtle bg-bg-card/90 px-2.5 py-1.5 text-text-muted">
                Python · OpenCV
              </div>
            </div>
          </div>
        ) : null}

        {variant === "paklang" ? (
          <div className="w-full max-w-md rounded-xl border border-border-strong bg-bg-card/95 p-4 font-mono text-[11px] shadow-sm">
            <div className="flex items-center justify-between border-b border-border-subtle pb-2 text-[9px] uppercase tracking-[0.12em] text-text-muted">
              <span>Lexer Stream</span>
              <span className="text-accent-blue">C++</span>
            </div>
            <div className="mt-3 space-y-1.5 text-[10px] leading-relaxed">
              <div className="flex items-center gap-2">
                <span className="rounded bg-accent-violet/15 px-1.5 py-0.5 text-accent-violet">
                  KEYWORD
                </span>
                <span className="text-text-muted">&rarr;</span>
                <span className="text-text-primary">source_token</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-accent-blue/15 px-1.5 py-0.5 text-accent-blue">
                  IDENT
                </span>
                <span className="text-text-muted">&rarr;</span>
                <span className="text-text-primary">identifier_sym</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded border border-border-subtle bg-bg-primary px-1.5 py-0.5 text-text-secondary">
                  OPERATOR
                </span>
                <span className="text-text-muted">&rarr;</span>
                <span className="text-text-primary">&quot;=&quot; | &quot;+&quot;</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded border border-border-subtle bg-bg-primary px-1.5 py-0.5 text-text-secondary">
                  DELIM
                </span>
                <span className="text-text-muted">&rarr;</span>
                <span className="text-text-muted">EOF / EOL</span>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* Explicit placeholder disclosure label */}
      <span className="pointer-events-none absolute right-3 bottom-2.5 rounded-md border border-border-subtle bg-bg-card/85 px-2 py-0.5 font-mono text-[9px] tracking-[0.04em] text-text-muted backdrop-blur-sm">
        {label}
      </span>
    </div>
  );
}
