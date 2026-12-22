# Deployment & Security Guide (Vercel & Cloudflare Pages)

This portfolio is a statically exported Next.js App Router application (`output: "export"`, output directory `out/`). It is configured for **Vercel** (`vercel.json`) and also retains **Cloudflare Pages** support (`public/_headers`).

---

## 1. Web3Forms Contact Form Setup (Required for Live Submissions)

The contact form submits directly to `https://api.web3forms.com/submit` using a **public** access key (safe to expose client-side, never a private secret).

1. Go to [https://web3forms.com](https://web3forms.com) and enter `muhammad.asaad010@gmail.com`.
2. Copy the access key emailed to you (format: UUID like `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`).
3. **For local development:**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local`:
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-real-web3forms-key-here
   ```
   Restart `npm run dev` (Next.js reads env vars at startup/build time).
4. **For production (Vercel):**
   Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` under **Project Settings → Environment Variables** (enable for *Production*, and *Preview* if desired), then **redeploy** so the static bundle embeds it.
5. **Recommended Web3Forms anti-spam hardening:** Inside your Web3Forms dashboard, restrict allowed domains to your live Vercel domain (e.g., `your-project.vercel.app` and any custom domain) and enable hCaptcha/reCAPTCHA if needed.

---

## 2. Deploying on Vercel (Primary)

`vercel.json` is already configured with `outputDirectory: "out"`, `trailingSlash: true`, security headers, and immutable asset caching. *(Important: Vercel ignores `public/_headers`, which is why `vercel.json` is included.)*

1. Push your repository to GitHub (confirm `.env.local` is **not** committed — it is excluded by `.gitignore`).
2. Log in to [https://vercel.com](https://vercel.com) → **Add New → Project** → import your GitHub repository.
3. Verify settings (auto-loaded from `vercel.json`):
   - **Framework Preset:** `Next.js`
   - **Build Command:** `next build`
   - **Output Directory:** `out`
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` = `<your-web3forms-public-key>`
   - *(Optional)* `NEXT_PUBLIC_SITE_URL` = `https://<your-domain>` — **If omitted, Vercel's built-in `VERCEL_PROJECT_PRODUCTION_URL` is automatically used** for `sitemap.xml`, `robots.txt`, canonical URLs, and Open Graph image URLs.
5. Click **Deploy**.

### Post-Deployment Verification (Vercel)

- [ ] Homepage and all 5 project routes return HTTP `200`:
  - `/projects/mashhoor/`
  - `/projects/ai-resume-analyzer/`
  - `/projects/career-craft/`
  - `/projects/facial-landmark-detection/`
  - `/projects/paklang/`
- [ ] Security headers appear in HTTP response headers (`curl -I https://<your-project>.vercel.app`):
  - `Content-Security-Policy`
  - `Strict-Transport-Security`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy`
  - `Cross-Origin-Opener-Policy: same-origin`
  - `Cross-Origin-Resource-Policy: same-origin`
  - `X-DNS-Prefetch-Control: off`
  - `X-Permitted-Cross-Domain-Policies: none`
- [ ] `/sitemap.xml` and `/robots.txt` contain your live HTTPS origin.
- [ ] `/opengraph-image` loads as a 1200×630 PNG.
- [ ] Dark and Light themes toggle cleanly without flash and persist across refreshes.
- [ ] Test a real submission through the contact form and confirm delivery to `muhammad.asaad010@gmail.com`.

---

## 3. Deploying on Cloudflare Pages (Alternative)

`public/_headers` is kept in sync with `vercel.json` for Cloudflare Pages:

- **Build command:** `npx next build`
- **Build output directory:** `out`
- **Environment variables:** `NODE_VERSION=22`, `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, `NEXT_PUBLIC_SITE_URL`

---

## 4. Security Architecture & Known Limitations

- **Zero backend attack surface:** No database, no authentication, no server-side API routes, no hardcoded private secrets.
- **No unsafe DOM sinks:** No `eval()`, no `new Function()`, no `dangerouslySetInnerHTML`, no `innerHTML`.
- **URL & link safety:** `SafeLink` validates allowed protocols (`https:`, `http:`, `mailto:`, `tel:`), rejects control characters, embedded credentials, and backslash protocol-relative tricks (`/\evil.com`), and always merges `noopener noreferrer` on `target="_blank"`.
- **Contact form resilience:** 12-second `AbortController` timeout prevents hung submits, single-line/multiline control-character stripping guards against CRLF header injection, checkbox honeypot filters naive bots, upstream error messages are length-capped and sanitized, and a 15-second `sessionStorage` cooldown limits rapid resubmissions.
- **Crash prevention:** `src/app/error.tsx` catches unexpected runtime errors without exposing stack traces in production; `matchMedia` and `IntersectionObserver` checks prevent crashes in older WebViews.
- **Known static hosting trade-offs:**
  - Client-side validation and cooldowns are UX protections, **not** a server-side security boundary. Configure domain restrictions and spam protection in Web3Forms for server-side enforcement.
  - Static Next.js exports inject inline RSC hydration scripts (`self.__next_f.push`), so `script-src` and `style-src` currently include `'unsafe-inline'`.
