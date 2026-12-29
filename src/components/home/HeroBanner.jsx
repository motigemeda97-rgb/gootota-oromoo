import { ArrowDown, ArrowRight, Info } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { Button } from '../common/Button'

export function HeroBanner() {
  const { t } = useLanguage()

  return (
    <section
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-obsidian pt-20"
      aria-label={t.hero.title}
    >
      {/* Atmospheric hero photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-archive.jpg"
          alt="Odaa tree silhouetted over the highlands at golden twilight"
          className="h-full w-full object-cover object-center opacity-75 animate-hero-zoom"
        />
        {/* Layered dark charcoal & obsidian vignettes for editorial legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/65"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_42%,rgba(201,162,94,0.12),transparent_58%)]"
          aria-hidden="true"
        />
      </div>

      {/* Subtle architectural frame lines */}
      <div
        className="pointer-events-none absolute inset-x-5 top-28 hidden h-px bg-gradient-to-r from-gold/25 via-transparent to-gold/15 sm:inset-x-8 lg:inset-x-10 lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 animate-fade-up">
            <span className="gold-rule-left h-px w-12" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold-light">
              {t.hero.eyebrow}
            </span>
          </div>

          <h1 className="mt-6 text-5xl font-medium leading-[1.02] tracking-tight text-ivory animate-fade-up animation-delay-150 sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            {t.hero.title}
          </h1>

          <p className="mt-5 font-display text-xl italic text-gold-light/95 animate-fade-up animation-delay-150 sm:text-2xl lg:text-[1.75rem]">
            {t.hero.tagline}
          </p>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-parchment/85 animate-fade-up animation-delay-300 sm:text-base">
            {t.hero.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up animation-delay-450">
            <Button to="/heroes" variant="primary" size="lg">
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/about" variant="secondary" size="lg">
              <span>{t.hero.secondaryCta}</span>
            </Button>
          </div>

          <div className="mt-12 inline-flex max-w-xl items-start gap-2.5 border-l border-gold/55 pl-3.5 text-xs leading-relaxed text-parchment/80 animate-fade-in animation-delay-450">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span>{t.hero.notice}</span>
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#mission"
        className="group absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-stone-muted transition-colors hover:text-gold-light sm:flex"
      >
        <span>{t.hero.scrollCue}</span>
        <ArrowDown
          className="h-4 w-4 text-gold/80 transition-transform duration-300 group-hover:translate-y-1"
          aria-hidden="true"
        />
      </a>
    </section>
  )
}
