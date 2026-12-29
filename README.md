# Gootota Oromoo

A bilingual digital historical archive dedicated to preserving and sharing the history, biographies, achievements, and contributions of Oromo heroes.

## Current Milestone

**Milestone 1 — Project Initialization & Initial Homepage**

- Clean React + Vite + JavaScript foundation
- Tailwind CSS v4 design system (obsidian/charcoal, antique gold, bronze, editorial serif + sans typography)
- React Router v7 navigation (`Home`, `Heroes`, `About`, `Login`, plus 404 handling)
- Bilingual language switcher (`Afaan Oromoo` / `English`) persisted in `localStorage`
- Initial homepage with atmospheric hero banner, archival mission pillars, clearly labeled placeholder Featured Heroes cards, and Historical Archive category framework
- Graceful Supabase client scaffold (`src/lib/supabase.js`) with **no fake authentication** and **no invented historical biographies**

## Project Structure

```text
gootota-oromoo/
├── public/
│   ├── favicon.svg
│   └── images/
│       └── hero-archive.jpg
├── src/
│   ├── components/
│   │   ├── common/      # Button, LanguageSwitcher, PlaceholderBadge, SectionHeading
│   │   ├── home/        # HeroBanner, MissionStatementSection, FeaturedHeroesSection, ArchivePillarsSection
│   │   └── layout/      # Navbar, Footer, RootLayout
│   ├── context/         # LanguageContext
│   ├── data/            # Clearly labeled placeholder content
│   ├── i18n/            # Bilingual Afaan Oromoo & English translations
│   ├── lib/             # Supabase client scaffold (null until .env.local configured)
│   ├── pages/           # HomePage, HeroesPage, AboutPage, LoginPage, NotFoundPage
│   ├── routes/          # AppRouter
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
└── vite.config.js
```

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Build for production
- `npm run lint` — Run Oxlint checks
- `npm run preview` — Preview production build

## Environment Variables (Future Milestones)

Copy `.env.example` to `.env.local` when connecting Supabase authentication, PostgreSQL, and storage:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```
