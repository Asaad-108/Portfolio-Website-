const ALLOWED_PROTOCOLS = new Set(["https:", "http:", "mailto:", "tel:"]);
const CONTROL_CHAR_REGEX = /[\u0000-\u001F\u007F]/;

/**
 * Validates that a URL uses an explicit safe protocol before rendering it as an href.
 * Rejects javascript:, data:, vbscript:, control characters, backslash tricks (/\evil.com),
 * protocol-relative URLs (//evil.com), and malformed URLs.
 */
export function isSafeHref(rawUrl: string | null | undefined): rawUrl is string {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || CONTROL_CHAR_REGEX.test(trimmed)) return false;

  // Reject backslash-prefixed paths normalized as protocol-relative by browsers
  if (trimmed.startsWith("\\") || trimmed.startsWith("/\\")) return false;

  // Relative app routes and anchor links
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  if (trimmed.startsWith("#")) return true;

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) return false;
    // Disallow embedded credentials in HTTP(S) URLs
    if (
      (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      (parsed.username || parsed.password)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Returns true if the URL points to an external HTTP(S) resource.
 */
export function isExternalHttpUrl(rawUrl: string | null | undefined): boolean {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || CONTROL_CHAR_REGEX.test(trimmed)) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function normalizeOrigin(raw: string | undefined): string | undefined {
  const trimmed = raw?.trim();
  if (!trimmed || CONTROL_CHAR_REGEX.test(trimmed)) return undefined;
  try {
    const withProtocol =
      trimmed.startsWith("http://") || trimmed.startsWith("https://")
        ? trimmed
        : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return undefined;
    }
    if (parsed.username || parsed.password) return undefined;
    return parsed.origin;
  } catch {
    return undefined;
  }
}

/**
 * Returns a normalized origin URL from NEXT_PUBLIC_SITE_URL, or Vercel's built-in
 * VERCEL_PROJECT_PRODUCTION_URL when deployed on Vercel. Returns undefined if unset
 * so we never invent a custom domain.
 */
export function getConfiguredSiteUrl(): string | undefined {
  return (
    normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
    normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL)
  );
}
