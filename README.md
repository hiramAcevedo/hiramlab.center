<!-- LOGO: HiramLab wordmark from Recursos/HiramLab(Hilab)/
     For GitHub rendering, reference the public/assets/ versions -->

<h1 align="center">HiramLab</h1>
<h3 align="center">Project showcase &amp; lab platform — hiramlab.center</h3>

<p align="center">
  Experiments, tools, and things we're building along the way
</p>

<p align="center">
  <a href="https://hiramlab.center"><img src="https://img.shields.io/badge/Live-hiramlab.center-FF0000?style=flat-square" alt="Live"/></a>
  <a href="https://hiram.work"><img src="https://img.shields.io/badge/Founder-hiram.work-812424?style=flat-square" alt="hiram.work"/></a>
  <a href="https://github.com/hiramAcevedo"><img src="https://img.shields.io/badge/Author-hiramAcevedo-181717?style=flat-square&logo=github&logoColor=white" alt="Author"/></a>
</p>

---

## Overview

Multi-page lab showcase built with Next.js 16 and the App Router. Features a tech-editorial design with blueprint grid aesthetics, MDX-powered project sheets, and full i18n support (EN/ES). Each project gets its own page with rich documentation rendered from MDX files.

---

## Stack

```
Next.js 16.1.6          App Router, Turbopack, Server Components
React 19.2.3            RSC + client components where needed
TypeScript              Strict mode
Tailwind CSS 4          @theme inline for CSS custom properties
Framer Motion           Scroll animations, AnimatePresence
next-intl 4.8           i18n with [locale] dynamic segment (EN, ES)
next-mdx-remote 6       MDX rendering in Server Components
gray-matter             Frontmatter parsing for project sheets
react-hook-form + Zod   Contact form validation
Resend                  Serverless email delivery
Playwright              E2E testing (dev)
```

---

## Architecture

```
hiramlab-center/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx              Root layout, fonts, providers
│   │   │   ├── page.tsx                Landing: Hero, Featured, Philosophy
│   │   │   ├── projects/
│   │   │   │   ├── page.tsx            All projects grid (from MDX)
│   │   │   │   └── [slug]/page.tsx     Individual project sheet (MDXRemote)
│   │   │   └── contact/page.tsx        Contact form with subject dropdown
│   │   ├── api/contact/route.ts        POST: Zod → Resend → rate limit
│   │   └── globals.css                 CSS tokens, blueprint-grid, prose styles
│   ├── components/
│   │   ├── LogoHiramLab.tsx            Full wordmark (desktop)
│   │   ├── LogoHiramLabShort.tsx       Short "Hilab" mark (mobile)
│   │   ├── Header.tsx                  Wordmark, nav, "Meet the Founder" link
│   │   ├── Hero.tsx                    Full viewport, decorative elements, CTAs
│   │   ├── FeaturedProjects.tsx        4 featured project cards
│   │   ├── Philosophy.tsx              4 principle cards
│   │   ├── ProjectSheet.tsx            Two-column: MDX content + sidebar
│   │   └── ProjectsGrid.tsx            Filterable grid of all projects
│   ├── i18n/                           Routing, request config, navigation
│   ├── lib/
│   │   └── projects.ts                 MDX file system loader (getAllProjects, getBySlug)
│   └── messages/                       en.json, es.json, zh.json (placeholder)
├── content/
│   └── projects/                       MDX project sheets (6 projects)
│       ├── hanziflow.mdx
│       ├── endopolis.mdx
│       ├── contextdistill.mdx
│       ├── precision-scroll-capture.mdx
│       ├── gesturecommander.mdx
│       └── eventmanager.mdx
├── public/assets/                      SVG + WebP logo variants
└── next.config.ts                      withNextIntl wrapper
```

---

## Project Sheets

Each project lives as an MDX file in `content/projects/` with frontmatter metadata:

```yaml
---
title: HanziFlow
slug: hanziflow
description: 6-tool ecosystem for Mandarin Chinese learning
status: active       # active | stable | mvp | development
license: MIT
stack: [Next.js, TypeScript, Python, FastAPI, Ollama]
category: ai         # ai | web | tool | desktop
---

# Markdown content rendered with MDXRemote...
```

The `lib/projects.ts` loader reads all MDX files at build time, parses frontmatter with `gray-matter`, and provides data to both the projects grid and individual project pages via `generateStaticParams`.

---

## Design System

| Token | Light | Dark |
|-------|-------|------|
| `--accent` | `#FF0000` | `#FF0000` |
| `--accent-secondary` | `#0014FF` | `#FDC400` |
| `--accent-green` | `#137B0C` | `#137B0C` |
| `--block-blue` | `rgba(0,20,255,0.46)` | `rgba(253,196,0,0.94)` |

**Fonts**: Same family as hiram.work — Rajdhani, IBM Plex Sans, JetBrains Mono, Libre Bodoni

**Special**: `.blueprint-grid` CSS class provides the characteristic grid background pattern on cards and sections.

---

## Quick Start

```bash
git clone https://github.com/HiramLab/hiramlab-center.git
cd hiramlab-center
npm install
npm run dev
```

Requires Node.js 20+. The dev server uses Turbopack by default.

### Adding a New Project

1. Create `content/projects/my-project.mdx` with the frontmatter schema above
2. Write the project documentation in MDX
3. The project automatically appears in the grid and gets its own route at `/projects/my-project`

### Environment Variables

```env
RESEND_API_KEY=re_...              # Required for contact form
UPSTASH_REDIS_REST_URL=https://... # Optional: rate limiting
UPSTASH_REDIS_REST_TOKEN=...       # Optional: rate limiting
```

---

## Companion Site

HiramLab is the lab side of the dual-site architecture. The professional portfolio lives at [hiram.work](https://hiram.work) — a single-page CV with the same design DNA and shared font stack.

---

<p align="center">
  <i>Built by <a href="https://github.com/hiramAcevedo">Hiram Acevedo</a> at <a href="https://github.com/HiramLab">HiramLab</a></i>
</p>
