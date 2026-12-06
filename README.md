# Design The Thought

![Next.js](https://img.shields.io/badge/Next.js-16.3.0-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.8-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

An editorial technology publication and AI discovery platform built with Next.js App Router, TypeScript, and Tailwind CSS.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Project Description

**Design The Thought** (`designthethought.com`) is a static-first web application combining long-form technology articles, AI tool reviews, plain-English technical explainers, multi-chapter study guides, and project build logs.

## Overview

The platform organizes technical writing and curated AI resources into four main areas:

- **Home (`/`)**: Featured essay spread, cross-desk highlights, AI Hub preview, and latest articles.
- **AI Hub (`/ai-hub`)**: Filterable directory of 8 AI tools, 8 AI explainers, 6 workflow guides, and 4 experiment logs.
- **Tech Articles (`/tech-articles`)**: Searchable archive of 40 articles across **AI & Tech**, **Startups & Biz**, and **Design & Growth**.
- **My Journey (`/my-journey`)**: Chronological build-in-public milestones and field notes.

Additional routes include the **Learn Library** (`/learn`) with 18 study subjects and informational pages (`/about`, `/contact`, `/privacy`, `/terms`, `/disclosure`).

## Features

**Implemented**
- **Filterable Catalogs**: Client-side search, category filters, and URL query sync across AI Tools and Tech Articles.
- **Editorial Reading View**: Scroll progress bar, table of contents, callouts, tables, FAQs, and related links (`/articles/[slug]`).
- **Global Search & Theme**: Keyboard-accessible search modal (`Cmd+K` / `Ctrl+K`) and persistent light/dark mode.
- **SEO & PWA**: Canonical metadata (`src/lib/seo.ts`), JSON-LD schemas, dynamic `sitemap.xml` and `opengraph-image`, legacy category redirects in `next.config.ts`, `manifest.json`, and `sw.js`.
- **Analytics**: `@vercel/analytics` and optional Google Analytics 4 (`GoogleAnalytics.tsx`).

**Optional / Client-Only**
- **AdSlot (`src/components/ads/AdSlot.tsx`)**: Disabled by default (`null`) unless `NEXT_PUBLIC_ADSENSE_CLIENT_ID` and a `slotId` are provided.
- **Forms**: Contact form opens a `mailto:` draft; newsletter signup stores emails in client `localStorage` (no backend API).

## Tech Stack

- **Framework**: Next.js `16.3.0` (App Router, Turbopack, SSG)
- **UI & Language**: React `19.2.8`, TypeScript `^5`
- **Styling & Icons**: Tailwind CSS `^4`, Lucide React `^1.28.0`, local variable fonts (`Manrope`, `Inter`, `JetBrains Mono`)
- **Tooling & Analytics**: ESLint `^9` (`eslint-config-next`), `@vercel/analytics`

## Installation

Requires **Node.js 20+** and **npm**.

```bash
git clone https://github.com/Sneha05-13/contentian-ai.git
cd contentian-ai
npm install
```

## Usage

```bash
npm run dev         # Start local dev server at http://localhost:3000
npm run build       # Build production bundle and pre-render static pages
npm run start       # Serve production build locally
npm run lint        # Run ESLint
npx tsc --noEmit    # Run TypeScript type check
```

## Environment Variables

Optional public variables (defaults are configured in `src/lib/siteConfig.ts`, so none are required locally):

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | `https://designthethought.com` | Canonical base URL for SEO and sitemap |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No | Built-in default ID | Google Analytics 4 measurement ID |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | No | `undefined` | Optional client ID for `AdSlot.tsx` |

Never commit `.env.local` or secrets (`.env*` files are excluded by `.gitignore`).

## Project Structure

```text
.
├── public/                 # Icons, editorial images, PWA manifest, sw.js
├── src/
│   ├── app/                # Next.js App Router pages, fonts, sitemap, robots
│   ├── components/         # UI components (layout, ai-hub, editorial, learn, search, seo, theme)
│   ├── data/               # Static datasets (articles, aiTools, aiBasics, guides, learn subjects)
│   └── lib/                # SEO helpers, gtag helper, site configuration
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Contributing

1. Fork the repo and create a feature branch (`git checkout -b fix/your-change`).
2. Keep changes focused and run `npx tsc --noEmit`, `npm run lint`, and `npm run build` before submitting a PR.

## License

This repository is marked `"private": true` in [package.json](package.json) and has no `LICENSE` file. All rights remain reserved unless a license is added by the repository owner.
