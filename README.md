# Poe Poe — Full-Stack Developer Portfolio

A responsive, dark portfolio for Nang Poe Poe Yee. Built with Next.js App Router, TypeScript, Tailwind CSS 4, Motion for React, Lucide, Simple Icons, and locally bundled Geist fonts. No database, external API, or paid service is required.

## Install and run

Use Node.js 20.9+ (Node 24 LTS recommended) and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm install` if intentionally changing dependencies; commit the updated lockfile.

## Edit content

All verified professional content lives in `src/data/`:

| File | Content |
| --- | --- |
| `profile.ts` | Public profile, contact links, education, optional availability, CV, site URL |
| `private-profile.ts` | Server-only phone configuration; never rendered publicly |
| `experience.ts` | Employers, editable start/end dates, responsibilities |
| `projects.ts` | All 11 projects, featured flags, categories, features, optional confirmed details |
| `skills.ts` | Skill categories and tools |
| `certificates.ts` | Names and optional verified issuer, date, image, verification link |

Section copy and layout are in `src/components/sections/`. Theme tokens and responsive styles are in `src/app/globals.css`. About, experience, and skill facts must remain consistent with the supplied professional profile.

Availability is hidden while `profile.availability` is `null`. The phone is in a `server-only` module; do not pass it to client components or render it. Never put secrets or private records into public files or `NEXT_PUBLIC_` environment variables.

## Project screenshots

Add approved, privacy-safe images to `public/images/projects/`. Then set the relevant project's fields:

```ts
image: '/images/projects/mpt-pay.webp',
imageAlt: 'Describe the approved interface shown in the screenshot',
```

The existing Next.js Image component optimizes the image and provides responsive sizes. Use appropriately compressed WebP/AVIF images. Without an image, the site renders CSS concept artwork that is explicitly labeled as illustrative. No actual customer, employee, or participant data should be added.

## Project details and filtering

In `src/data/projects.ts`, edit `title`, `description`, `features`, `category`, or `group`. `group` controls category filtering. Add only confirmed project-specific technologies to `technologies`; the technology selector populates automatically. General professional skills are not evidence of a particular project's stack.

Optional `problem`, `role`, `architecture`, and `challenges` fields accept approved descriptive text. Missing business context and contributions display clearly marked placeholders; missing architecture and challenges are omitted. Set `featured: true` on the six projects you want on the homepage. New projects automatically get a statically generated detail route and sitemap entry. Do not change an established slug without arranging redirects.

The DMIS project is privacy sensitive. Keep descriptions at a functional level and use approved, de-identified artwork only. A project association does not imply employment by its associated organization. No employer/project associations, ownership claims, testimonials, outcomes, repositories, or live demos have been invented.

## Add a CV

Place your real, approved CV at `public/resume.pdf`, then change `resume` in `src/data/profile.ts` from `null` to `'/resume.pdf'`. Download buttons appear in the hero and contact sections. Keep `null` until the file exists; no placeholder CV is included.

## Certificates

Edit `src/data/certificates.ts`. Each certificate supports optional `issuer`, `date`, `image` (a path under `public/`), and `verification` (a real HTTPS verification URL). Omit fields until verified. Adding a verification URL enables the external verification action.

## Production build

```sh
npm run typecheck
npm run build
npm start
```

The build generates the homepage, project directory, all 11 project pages, metadata, robots, and a social sharing image. `npm start` serves the production build. Fonts are bundled locally; builds do not fetch Google Fonts. No Lighthouse scores are claimed without a Lighthouse audit.

## Deploy to Vercel

1. Push this project, including `package-lock.json`, to your GitHub or GitLab repository.
2. Import that repository at Vercel → Add New → Project.
3. Keep the auto-detected Next.js preset, project root, and default `npm run build` command. Use a supported Node LTS runtime.
4. Set `NEXT_PUBLIC_SITE_URL` to your actual production origin, for example `https://your-domain.com` (no path). This is the only optional environment variable, and enables absolute canonicals and sitemap entries.
5. Deploy. Future pushes to the production branch automatically deploy; pull requests receive preview deployments according to your Vercel settings.
6. Check the deployed homepage, `/projects`, a project detail, `/sitemap.xml`, `/robots.txt`, and `/opengraph-image`.

Without a configured URL, the sitemap intentionally has no URLs rather than publishing a fabricated domain. Next.js may use localhost for automatically generated social image URLs during local builds. Set the production URL and rebuild before publishing.

## Custom domain

In Vercel Project → Settings → Domains, add your owned domain and follow the exact DNS records Vercel displays at your DNS provider. Wait for verification and automatic HTTPS. Set `NEXT_PUBLIC_SITE_URL` to the preferred HTTPS domain and redeploy. Configure the alternate domain to redirect to the preferred domain in Vercel.

Deployment references: [Next.js deployment](https://nextjs.org/docs/app/getting-started/deploying), [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain).

## Accessibility and interaction

Semantic headings and landmarks, a skip link, visible keyboard focus, mobile navigation with Escape support, reduced-motion handling, active section indication, filter status announcements, and clipboard feedback are included. Contact uses `mailto:` and LinkedIn; no nonfunctional form or backend is included.
