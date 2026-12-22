# Muhammad Asaad — Personal Brand & Interactive Portfolio

A production-ready, statically exported personal portfolio built with **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, **Motion for React**, and **Lucide React**.

Positions Muhammad Asaad across:
- **Software Engineering** (Full-stack web, mobile, AI/computer vision, language tooling)
- **Entrepreneurship** (Founder & CEO, Devaosis)
- **Business Development** (Business Development Executive, Assertsoft)

---

## Features

- **Two Complete Design Systems** — Individually crafted Dark (`#08090D`) and Light (`#F8F9FC`) themes using CSS variables (`@theme inline`), system preference detection, `localStorage` persistence, cross-tab sync, and a synchronous external bootstrap script (`public/theme-init.js`) that prevents theme flash without `dangerouslySetInnerHTML`.
- **Editorial Hero** — Rotating role indicator, availability badge, mouse-responsive subtle ambient lighting (automatically disabled on touch devices and reduced motion), identity snapshot card, and primary CTAs.
- **About & Education** — BSCS at University of Central Punjab (2022–2026), engineering and business background.
- **Interactive Experience Timeline** — Scroll-linked progress rail, expandable/collapsible role entries, keyboard accessibility, and exact verified employment history (Devaosis, Assertsoft with Tailoring ERP, AiforMAX, Maqminds).
- **Filterable Featured Projects Gallery** — Category filter tabs, animated cards, clearly labeled conceptual visual previews (distinguished from real app screenshots), accessible quick-view modal, and dedicated static pages at `/projects/[slug]/` for all five projects.
- **Business Ventures** — Distinct identities for Assertsoft (with verified Tailoring ERP link `https://tailoring.assersoft.com`, framed as business development & marketing) and Devaosis (CEO & Founder).
- **Interactive Technical Ecosystem** — All seven CV skill categories with interactive filtering and zero fabricated proficiency percentages or years of experience.
- **Web3Forms Contact Form** — Client-side validation, email validation, character limits, honeypot spam protection, duplicate submission prevention, loading/success/error states, and clear setup notice when `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is not yet configured.
- **SEO & Social Metadata** — Title templates, meta description, Open Graph metadata, Twitter Card metadata, static generated OG image (`opengraph-image.tsx`), SVG favicon, `sitemap.ts`, and `robots.ts`.
- **Static Security Hardening** — `public/_headers` for Cloudflare Pages (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`).

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── _headers                 # Cloudflare Pages security headers & caching
│   ├── favicon.svg              # MA monogram SVG favicon
│   └── theme-init.js            # Zero-FOUC synchronous theme script
├── src/
│   ├── app/
│   │   ├── globals.css          # Dark & Light design tokens + utilities
│   │   ├── layout.tsx           # Root layout, fonts, SEO metadata, theme & motion providers
│   │   ├── page.tsx             # Main portfolio landing page
│   │   ├── not-found.tsx        # Branded 404 page
│   │   ├── opengraph-image.tsx  # Static Open Graph PNG generator
│   │   ├── robots.ts            # Static robots.txt generator
│   │   ├── sitemap.ts           # Static sitemap.xml generator
│   │   └── projects/[slug]/
│   │       └── page.tsx         # Pre-rendered project detail pages
│   ├── components/
│   │   ├── layout/              # Navbar, Footer, ThemeToggle, ScrollProgress
│   │   ├── projects/            # ProjectCard, ProjectDetailModal, ProjectPreview
│   │   ├── providers/           # ThemeProvider (useSyncExternalStore)
│   │   ├── sections/            # Hero, About, ExperienceTimeline, ProjectsGallery,
│   │   │                        # BusinessVentures, TechnicalSkills, Contact
│   │   └── ui/                  # Reveal, SafeLink, SectionHeading, BrandIcons
│   ├── data/                    # Centralized, editable content configs
│   │   ├── site.ts
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   ├── ventures.ts
│   │   └── skills.ts
│   └── lib/
│       ├── url.ts               # Safe href & URL validation helpers
│       └── utils.ts             # Class name helper
├── .env.example                 # Public environment variable template
├── .gitignore
├── DEPLOYMENT.md                # Cloudflare Pages deployment & security guide
├── eslint.config.mjs            # Next.js 16 flat ESLint config
├── next.config.ts               # output: "export", trailingSlash: true
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional locally, required for live contact form & canonical URLs):**
   ```bash
   cp .env.example .env.local
   ```
   Fill in:
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` — Public access key from [Web3Forms](https://web3forms.com).
   - `NEXT_PUBLIC_SITE_URL` — Your production URL (e.g., `https://your-project.pages.dev`, no trailing slash).

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Verify quality & build:**
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
   The static production export is written to `out/`.

5. **Preview static build locally:**
   ```bash
   npm run start
   ```

---

## Updating Portfolio Content

All copy, roles, projects, ventures, and skills live inside `src/data/`:
- `src/data/site.ts` — Name, headline, bio, education, contact info, social links, SEO defaults.
- `src/data/experience.ts` — Timeline entries, responsibilities, skills, featured product links.
- `src/data/projects.ts` — Projects, categories, problem/solution/implementation, and verified `githubUrl` / `liveUrl` fields (leave `null` until verified URLs exist).
- `src/data/ventures.ts` — Assertsoft and Devaosis venture details.
- `src/data/skills.ts` — Skill categories and items.

To replace a conceptual project preview with a real screenshot later, place the optimized image in `public/projects/` and render it in `src/components/projects/ProjectPreview.tsx`.

---

## Security Notes & Static Hosting Limitations

- Zero backend credentials, database connections, or server-side API routes exist in this repository.
- No `eval()`, no `dangerouslySetInnerHTML`, and external URLs are validated with explicit safe protocols (`https:`, `http:`, `mailto:`, `tel:`) via `SafeLink`.
- External links opening in a new tab always carry `rel="noopener noreferrer"`.
- **Static Hosting Trade-offs:** Because the app uses `output: "export"`, there is no server-side authorization or server-side rate limiting. Contact form spam protection relies on Web3Forms' server-side handling plus a client-side honeypot field and duplicate-submit throttling.
- **CSP Note:** Next.js App Router static exports emit inline RSC hydration scripts (`self.__next_f.push`), so `public/_headers` includes `'unsafe-inline'` in `script-src` and `style-src` for compatibility. See `DEPLOYMENT.md` for details.
