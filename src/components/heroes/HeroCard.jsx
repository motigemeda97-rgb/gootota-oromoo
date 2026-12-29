import { ArrowRight, CheckCircle2, ImageOff } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { PlaceholderBadge } from '../common/PlaceholderBadge'

export function HeroCard({ hero }) {
  const { language, t } = useLanguage()

  const displayName = hero.name?.[language] ?? hero.name?.en ?? ''
  const displayDescription =
    hero.shortDescription?.[language] ?? hero.shortDescription?.en ?? ''
  const categoryLabel = t.directory.categories[hero.category] ?? hero.category
  const periodLabel = hero.periodLabel
    ? hero.periodLabel
    : t.directory.periods[hero.period] ?? hero.period

  return (
    <Link
      to={`/heroes/${hero.slug}`}
      className="group flex flex-col overflow-hidden border border-charcoal-700/85 bg-charcoal-950/90 shadow-archival transition-all duration-300 hover:border-gold/55 hover:bg-charcoal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      {/* Portrait frame (real image when verified data exists, reserved frame otherwise) */}
      <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden border-b border-charcoal-800 bg-gradient-to-b from-charcoal-800/45 to-charcoal-950">
        {hero.imageUrl ? (
          <>
            <img
              src={hero.imageUrl}
              alt={displayName}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/30"
              aria-hidden="true"
            />
          </>
        ) : (
          <>
            <div
              className="pointer-events-none absolute inset-4 border border-dashed border-bronze/35 transition-colors duration-300 group-hover:border-gold/45"
              aria-hidden="true"
            />
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/25 bg-obsidian/80 text-bronze transition-colors duration-300 group-hover:border-gold/50 group-hover:text-gold">
                <ImageOff className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-stone-muted">
                {t.featured.portraitPlaceholder}
              </span>
            </div>
          </>
        )}

        <span className="absolute left-6 top-6 rounded-xs bg-obsidian/70 px-2 py-0.5 font-mono text-[10px] tracking-[0.18em] text-stone-dim backdrop-blur-xs">
          {hero.referenceCode}
        </span>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {hero.isPlaceholder ? (
            <PlaceholderBadge label={t.badges.placeholder} />
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xs border border-gold/40 bg-gold/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-gold-light">
              <CheckCircle2 className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
              <span>{t.badges.verified}</span>
            </span>
          )}
          <span className="font-mono text-[11px] text-gold/75">
            #{hero.slotNumber}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-medium text-ivory transition-colors duration-200 group-hover:text-gold-light">
          {displayName}
        </h3>

        {hero.isPlaceholder && (
          <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-gold/80">
            {t.badges.awaitingVerification}
          </p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-stone-muted">
          {displayDescription}
        </p>

        <div className="mt-6 space-y-1.5 border-t border-charcoal-800 pt-4 text-xs text-stone-muted">
          <p>
            <span className="text-stone-dim">
              {hero.isPlaceholder
                ? t.directory.plannedCategoryLabel
                : t.directory.categoryLabelCard}
              :{' '}
            </span>
            <span className="text-parchment/90">{categoryLabel}</span>
          </p>
          <p>
            <span className="text-stone-dim">
              {hero.isPlaceholder
                ? t.directory.plannedPeriodLabel
                : t.directory.periodLabelCard}
              :{' '}
            </span>
            <span className="text-parchment/90">{periodLabel}</span>
          </p>
          {hero.isPlaceholder && (
            <p className="text-stone-dim">{t.directory.datesPending}</p>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-charcoal-800/80 pt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-gold transition-colors duration-200 group-hover:text-gold-light">
          <span>{t.directory.viewRecord}</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  )
}
