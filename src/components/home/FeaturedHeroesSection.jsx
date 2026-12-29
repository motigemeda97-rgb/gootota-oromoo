import { Archive, ArrowRight } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { PLACEHOLDER_FEATURED_SLOTS } from '../../data/placeholderContent'
import { Button } from '../common/Button'
import { SectionHeading } from '../common/SectionHeading'
import { HeroCard } from '../heroes/HeroCard'

export function FeaturedHeroesSection() {
  const { t } = useLanguage()

  return (
    <section
      id="featured-heroes"
      className="relative border-t border-gold/15 bg-obsidian py-24 archival-grain sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t.featured.eyebrow}
            title={t.featured.title}
            subtitle={t.featured.subtitle}
          />
          <Button to="/heroes" variant="secondary" size="md">
            <span>{t.featured.viewAll}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        {/* Reusable HeroCard grid with clearly labeled placeholder records */}
        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {PLACEHOLDER_FEATURED_SLOTS.map((hero) => (
            <HeroCard key={hero.id} hero={hero} />
          ))}
        </div>

        {/* Transparent archival disclaimer */}
        <div className="mt-10 flex items-start gap-3 border border-bronze/35 bg-charcoal-950/80 px-5 py-4">
          <Archive className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-stone-muted sm:text-sm">
            {t.featured.disclaimer}
          </p>
        </div>
      </div>
    </section>
  )
}
