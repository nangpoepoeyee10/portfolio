# Nang Poe Poe Yee — Full-Stack Developer Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Deploy with Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)

A modern, responsive developer portfolio for **Nang Poe Poe Yee (Poe Poe)**, a Full-Stack Web Developer based in Yangon, Myanmar. Designed with a dark editorial aesthetic, crisp typography, smooth motion, and static-first performance—requiring no database, external API, or paid services.

---

## Highlights

- **Interactive Hero & Career Overview** — Tabbed `developer.ts` / `stack.json` code preview alongside a factual career highlights strip.
- **Interactive Skills & Project Discovery** — Category-filtered skill toolkit, searchable 11-project archive (`/projects`), and statically generated project detail pages (`/projects/[slug]`).
- **Accessible & Smooth UX** — Top scroll progress indicator, active section tracking, keyboard-friendly navigation with Escape support, skip link, clipboard copy feedback, back-to-top button, and `prefers-reduced-motion` support.
- **Privacy & Accuracy First** — Verified profile data only; server-only private contact configuration (`private-profile.ts`) is never exposed to client bundles; privacy-sensitive work (DMIS) is presented strictly at a functional level.
- **SEO & Social Metadata** — Static generation for all routes, JSON-LD `Person` schema, dynamic Open Graph image (`/opengraph-image`), `/robots.txt`, and `/sitemap.xml`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Static Site Generation) |
| UI Library | React 19 |
| Language | TypeScript 5.9 |
| Styling | Tailwind CSS 4 + Custom Design System (`src/app/globals.css`) |
| Motion | Motion for React (`motion`) |
| Icons | Lucide React & Simple Icons |
| Typography | Locally bundled Geist Sans & Geist Mono (`geist`) |

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css            # Design tokens, typography, layout & responsive styles
│   ├── layout.tsx             # Root layout, metadata, JSON-LD schema & fonts
│   ├── page.tsx               # Homepage composition
│   ├── opengraph-image.tsx    # Social sharing image generator
│   ├── robots.ts              # Robots configuration
│   ├── sitemap.ts             # Automatic sitemap generation
│   └── projects/
│       ├── page.tsx           # Searchable & filterable project archive
│       └── [slug]/page.tsx    # Statically generated project detail pages
├── components/
│   ├── layout/                # Navbar (with scroll progress), Footer
│   ├── projects/              # ProjectCard, ProjectGrid, ProjectArt
│   ├── sections/              # Hero, HeroCodeCard, About, Experience, Skills, FeaturedProjects, Credentials, Contact
│   └── ui/                    # Reveal, SectionHeading, BackToTop
├── data/                      # Single source of truth for all portfolio content
└── lib/                       # Metadata and URL utilities
```

---

## Getting Started

### Prerequisites

- **Node.js 20.9+** (Node 24 LTS recommended)
- **npm**

### Local Development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Verification

```bash
npm run typecheck
npm run build
npm start
```

All pages, including the homepage, `/projects`, all 11 `/projects/[slug]` routes, `/sitemap.xml`, `/robots.txt`, and `/opengraph-image`, are pre-rendered statically.

---

## Managing Content

All portfolio content is managed in `src/data/`:

| File | Purpose |
| --- | --- |
| `src/data/profile.ts` | Public profile, contact links, education, optional availability, CV path, and site URL |
| `src/data/private-profile.ts` | Server-only phone configuration (never rendered publicly or passed to client components) |
| `src/data/experience.ts` | Work history, roles, dates, and responsibilities |
| `src/data/projects.ts` | All 11 projects, featured flags, categories, features, and optional deep-dive fields |
| `src/data/skills.ts` | Skill groups and technologies |
| `src/data/certificates.ts` | Certificates with optional verified issuer, date, image, and verification URL |

### Adding Project Screenshots

Place approved, privacy-safe WebP/AVIF screenshots in `public/images/projects/` and configure the project entry in `src/data/projects.ts`:

```ts
image: '/images/projects/example.webp',
imageAlt: 'Concise description of the approved interface',
```

When `image` is omitted, the portfolio renders labeled illustrative concept artwork. Never include real customer, employee, or participant data.

### Adding Project Case-Study Details

Each project supports optional `technologies`, `problem`, `role`, `architecture`, and `challenges` fields. Optional sections and the technology filter automatically appear once populated. Set `featured: true` on the 6 projects you want highlighted on the homepage.

### Adding a Resume (CV)

1. Place your PDF at `public/resume.pdf`.
2. Update `resume` in `src/data/profile.ts` from `null` to `'/resume.pdf'`.

Download buttons will automatically appear in the Hero and Contact sections.

---

## Deploying to Vercel

1. Push this repository (including `package-lock.json`) to GitHub or GitLab.
2. Go to [Vercel](https://vercel.com) → **Add New → Project** and import your repository.
3. Keep the auto-detected **Next.js** preset and default `npm run build` command.
4. Set the optional environment variable:
   - `NEXT_PUBLIC_SITE_URL` = your production origin (e.g., `https://poe-portfolio.vercel.app`, with no trailing slash). This enables absolute canonical URLs and populates `/sitemap.xml`.
5. Click **Deploy**. Future pushes to your default branch deploy automatically.

To attach a custom domain, configure it in **Vercel Project → Settings → Domains**, update `NEXT_PUBLIC_SITE_URL` to match your preferred HTTPS domain, and redeploy.

---

## Contact

- **Email:** [nangpoepoeyee10@gmail.com](mailto:nangpoepoeyee10@gmail.com)
- **LinkedIn:** [linkedin.com/in/nangpoepoeyee](https://www.linkedin.com/in/nangpoepoeyee)
- **Location:** Yangon, Myanmar
