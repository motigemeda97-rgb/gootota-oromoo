import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  ImageOff,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { PlaceholderBadge } from '../components/common/PlaceholderBadge'
import { useLanguage } from '../context/LanguageContext'
import {
  getHeroBySlug,
  PLACEHOLDER_HERO_RECORDS,
} from '../data/placeholderContent'

function DetailSection({ icon: Icon, title, emptyMessage, children }) {
  return (
    <section className="border border-charcoal-700/85 bg-charcoal-950/90 p-6 sm:p-8">
      <div className="flex items-center gap-3 border-b border-charcoal-800 pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xs border border-gold/30 bg-obsidian text-gold">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-medium text-ivory">{title}</h2>
      </div>
      <div className="mt-5">
        {children ?? (
          <p className="border-l border-bronze/50 pl-4 text-sm italic leading-relaxed text-stone-muted">
            {emptyMessage}
          </p>
        )}
      </div>
    </section>
  )
}

export function HeroDetailPage() {
  const { slug } = useParams()
  const { language, t } = useLanguage()

  const hero = getHeroBySlug(slug)

  if (!hero) {
    return (
      <section className="flex min-h-[78vh] items-center bg-obsidian px-5 pb-20 pt-32 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-xl border border-gold/20 bg-charcoal-950/90 p-8 text-center shadow-archival sm:p-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
            {t.heroDetail.notFoundEyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-medium text-ivory sm:text-5xl">
            {t.heroDetail.notFoundTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-stone-muted">
            {t.heroDetail.notFoundDescription}
          </p>
          <div className="mt-9">
            <Button to="/heroes" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t.heroDetail.backToDirectory}</span>
            </Button>
          </div>
        </div>
      </section>
    )
  }

  const currentIndex = PLACEHOLDER_HERO_RECORDS.findIndex(
    (record) => record.slug === hero.slug
  )
  const previousHero =
    currentIndex > 0 ? PLACEHOLDER_HERO_RECORDS[currentIndex - 1] : null
  const nextHero =
    currentIndex >= 0 && currentIndex < PLACEHOLDER_HERO_RECORDS.length - 1
      ? PLACEHOLDER_HERO_RECORDS[currentIndex + 1]
      : null

  const displayName = hero.name?.[language] ?? hero.name?.en ?? ''
  const displayDescription =
    hero.shortDescription?.[language] ?? hero.shortDescription?.en ?? ''
  const categoryLabel = t.directory.categories[hero.category] ?? hero.category
  const periodLabel = hero.periodLabel
    ? hero.periodLabel
    : t.directory.periods[hero.period] ?? hero.period
  const biographyText =
    typeof hero.biography === 'string'
      ? hero.biography
      : hero.biography?.[language] ?? hero.biography?.en ?? null
  const achievements = Array.isArray(hero.achievements) ? hero.achievements : []
  const sources = Array.isArray(hero.sources) ? hero.sources : []

  return (
    <section className="min-h-screen bg-obsidian pb-24 pt-28 archival-grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Back link */}
        <Link
          to="/heroes"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-light"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.heroDetail.backToDirectory}</span>
        </Link>

        {/* Placeholder verification banner */}
        {hero.isPlaceholder && (
          <div className="mt-6 flex items-start gap-3 border border-bronze/50 bg-bronze-dark/15 px-5 py-4">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
                {t.heroDetail.placeholderBannerTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-parchment/80 sm:text-sm">
                {t.heroDetail.placeholderBannerText}
              </p>
            </div>
          </div>
        )}

        {/* Header layout: Portrait + Core Identity */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Portrait frame */}
          <div className="lg:col-span-5">
            <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden border border-gold/25 bg-gradient-to-b from-charcoal-800/45 to-charcoal-950 shadow-archival">
              {hero.imageUrl ? (
                <img
                  src={hero.imageUrl}
                  alt={displayName}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <>
                  <div
                    className="pointer-events-none absolute inset-5 border border-dashed border-bronze/40"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col items-center gap-3 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/25 bg-obsidian/85 text-bronze">
                      <ImageOff className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="text-xs uppercase tracking-[0.22em] text-stone-muted">
                      {t.featured.portraitPlaceholder}
                    </span>
                  </div>
                </>
              )}
              <span className="absolute left-6 top-6 rounded-xs bg-obsidian/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-stone-dim">
                {hero.referenceCode}
              </span>
            </div>
          </div>

          {/* Title, summary & metadata */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              {hero.isPlaceholder ? (
                <PlaceholderBadge label={t.badges.placeholder} />
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-xs border border-gold/40 bg-gold/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-gold-light">
                  <CheckCircle2 className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
                  <span>{t.badges.verified}</span>
                </span>
              )}
              <span className="font-mono text-xs text-gold/80">
                #{hero.slotNumber}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-medium leading-[1.08] text-ivory sm:text-5xl">
              {displayName}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-parchment/85">
              {displayDescription}
            </p>

            {/* Metadata table */}
            <div className="mt-8 border border-charcoal-700/85 bg-charcoal-950/90 p-6">
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                {t.heroDetail.metadataTitle}
              </h2>
              <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-charcoal-800 pt-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-stone-dim">
                    {t.heroDetail.referenceCode}
                  </dt>
                  <dd className="mt-1 font-mono text-parchment">
                    {hero.referenceCode}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-stone-dim">
                    {t.heroDetail.status}
                  </dt>
                  <dd className="mt-1 text-gold-light">
                    {hero.isPlaceholder
                      ? t.heroDetail.statusPlaceholder
                      : t.heroDetail.statusVerified}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-stone-dim">
                    {hero.isPlaceholder
                      ? t.heroDetail.category
                      : t.heroDetail.categoryVerified}
                  </dt>
                  <dd className="mt-1 text-parchment">{categoryLabel}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-stone-dim">
                    {t.heroDetail.period}
                  </dt>
                  <dd className="mt-1 text-parchment">{periodLabel}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-stone-dim">
                    {t.heroDetail.dates}
                  </dt>
                  <dd className="mt-1 text-stone-muted">
                    {hero.periodLabel ?? t.heroDetail.datesPending}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Structured historical content sections */}
        <div className="mt-12 grid gap-7">
          <DetailSection
            icon={BookOpen}
            title={t.heroDetail.biographyTitle}
            emptyMessage={t.heroDetail.biographyEmpty}
          >
            {biographyText ? (
              <p className="max-w-3xl text-sm leading-relaxed text-parchment/90 sm:text-base">
                {biographyText}
              </p>
            ) : null}
          </DetailSection>

          <DetailSection
            icon={Award}
            title={t.heroDetail.achievementsTitle}
            emptyMessage={t.heroDetail.achievementsEmpty}
          >
            {achievements.length > 0 ? (
              <ul className="space-y-3 text-sm leading-relaxed text-parchment/90">
                {achievements.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                    <span>{typeof item === 'string' ? item : item[language] ?? item.en}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </DetailSection>

          <DetailSection
            icon={FileText}
            title={t.heroDetail.sourcesTitle}
            emptyMessage={t.heroDetail.sourcesEmpty}
          >
            {sources.length > 0 ? (
              <ul className="space-y-2.5 text-sm leading-relaxed text-parchment/85">
                {sources.map((source, index) => (
                  <li key={index} className="border-l border-gold/40 pl-4">
                    {typeof source === 'string' ? source : source[language] ?? source.en}
                  </li>
                ))}
              </ul>
            ) : null}
          </DetailSection>
        </div>

        {/* Previous / Next archival record navigation */}
        <div className="gold-rule mt-14 h-px w-full" aria-hidden="true" />
        <div className="mt-8 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          {previousHero ? (
            <Link
              to={`/heroes/${previousHero.slug}`}
              className="group flex items-center gap-3 border border-charcoal-700 bg-charcoal-950/70 px-5 py-3.5 transition-colors hover:border-gold/45"
            >
              <ArrowLeft
                className="h-4 w-4 text-gold transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-dim">
                  {t.heroDetail.previousRecord}
                </p>
                <p className="mt-0.5 font-display text-lg text-ivory group-hover:text-gold-light">
                  {previousHero.name?.[language] ?? previousHero.name?.en}
                </p>
              </div>
            </Link>
          ) : (
            <span />
          )}

          {nextHero ? (
            <Link
              to={`/heroes/${nextHero.slug}`}
              className="group flex items-center justify-end gap-3 border border-charcoal-700 bg-charcoal-950/70 px-5 py-3.5 text-right transition-colors hover:border-gold/45"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-dim">
                  {t.heroDetail.nextRecord}
                </p>
                <p className="mt-0.5 font-display text-lg text-ivory group-hover:text-gold-light">
                  {nextHero.name?.[language] ?? nextHero.name?.en}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </div>
    </section>
  )
}
