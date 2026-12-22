import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Globe } from "lucide-react";
import { getProjectBySlug, projectsData } from "@/data/projects";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { SafeLink } from "@/components/ui/SafeLink";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { getConfiguredSiteUrl } from "@/lib/url";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  const siteUrl = getConfiguredSiteUrl();

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: siteUrl
      ? {
          canonical: `/projects/${project.slug}/`,
        }
      : undefined,
    openGraph: {
      title: `${project.title} — Muhammad Asaad`,
      description: project.shortDescription,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Muhammad Asaad Portfolio`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projectsData.findIndex((p) => p.slug === project.slug);
  const nextProject = projectsData[(currentIdx + 1) % projectsData.length];

  return (
    <article className="min-h-screen bg-bg-primary pt-28 pb-24 lg:pt-36">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        {/* Back link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs font-medium text-text-muted transition-colors hover:text-accent-blue"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>

        {/* Project header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="text-accent-blue">{project.index}</span>
            <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
            <span className="text-text-muted">{project.category}</span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-muted sm:text-lg">
            {project.fullDescription}
          </p>

          {/* Tech stack */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border-subtle bg-bg-card px-3 py-1 font-mono text-xs text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Verified external links only */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <SafeLink
                href={project.githubUrl}
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-bg-card px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent-blue hover:text-accent-blue"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View Source on GitHub</span>
              </SafeLink>
            ) : null}
            {project.liveUrl ? (
              <SafeLink
                href={project.liveUrl}
                className="accent-button inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </SafeLink>
            ) : null}
            {!project.githubUrl && !project.liveUrl ? (
              <span className="rounded-lg border border-border-subtle bg-bg-card px-3.5 py-2 font-mono text-xs text-text-muted">
                Public GitHub repository and live demo URLs are not currently
                listed.
              </span>
            ) : null}
          </div>
        </header>

        {/* Preview visual */}
        <div className="surface-card mt-12 overflow-hidden rounded-2xl">
          <ProjectPreview
            variant={project.previewVariant}
            label={project.previewLabel}
            className="border-b-0"
          />
        </div>

        {/* Problem / Solution */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="surface-card rounded-2xl p-6 sm:p-7">
            <h2 className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-text-muted">
              The Problem
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
              {project.problem}
            </p>
          </section>

          <section className="surface-card rounded-2xl p-6 sm:p-7">
            <h2 className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-accent-blue">
              The Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
              {project.solution}
            </p>
          </section>
        </div>

        {/* Implementation & Highlights */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <section className="surface-card rounded-2xl p-6 sm:p-7 lg:col-span-7">
            <h2 className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-text-muted">
              Technical Implementation
            </h2>
            <ul className="mt-4 space-y-3">
              {project.implementation.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-text-secondary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card rounded-2xl p-6 sm:p-7 lg:col-span-5">
            <h2 className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-text-muted">
              Key Capabilities
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Next project nav */}
        {nextProject ? (
          <div className="mt-14 border-t border-border-subtle pt-10">
            <Link
              href={`/projects/${nextProject.slug}/`}
              className="surface-card surface-card-interactive group flex items-center justify-between gap-4 rounded-2xl p-6"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
                  Next Project · {nextProject.index}
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-text-primary transition-colors group-hover:text-accent-blue sm:text-2xl">
                  {nextProject.title}
                </p>
                <p className="mt-0.5 text-xs text-text-muted">
                  {nextProject.category}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-secondary transition-colors group-hover:border-accent-blue group-hover:text-accent-blue">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}
