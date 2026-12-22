import React from "react";
import { isExternalHttpUrl, isSafeHref } from "@/lib/url";

interface SafeLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string | null | undefined;
  children: React.ReactNode;
}

function ensureSafeRel(rel: string | undefined): string {
  const tokens = new Set(
    (rel ?? "")
      .split(/\s+/)
      .map((token) => token.trim().toLowerCase())
      .filter(Boolean)
  );
  tokens.add("noopener");
  tokens.add("noreferrer");
  return Array.from(tokens).join(" ");
}

/**
 * Renders an anchor tag only when the href passes explicit protocol validation.
 * Always enforces rel="noopener noreferrer" when target="_blank" is used (even if custom rel is supplied).
 */
export function SafeLink({
  href,
  children,
  target,
  rel,
  ...rest
}: SafeLinkProps) {
  if (!isSafeHref(href)) {
    return null;
  }

  const external = isExternalHttpUrl(href);
  const resolvedTarget = target ?? (external ? "_blank" : undefined);
  const resolvedRel =
    resolvedTarget === "_blank" ? ensureSafeRel(rel) : rel;

  return (
    <a href={href.trim()} target={resolvedTarget} rel={resolvedRel} {...rest}>
      {children}
    </a>
  );
}
