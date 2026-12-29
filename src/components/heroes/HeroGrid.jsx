import { RotateCcw, SearchX } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { Button } from '../common/Button'
import { HeroCard } from './HeroCard'

function HeroCardSkeleton() {
  return (
    <div
      className="flex flex-col overflow-hidden border border-charcoal-800 bg-charcoal-950/80"
      aria-hidden="true"
    >
      <div className="aspect-[4/3] w-full animate-pulse bg-charcoal-800/60" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <div className="h-5 w-32 animate-pulse rounded-xs bg-charcoal-800" />
          <div className="h-4 w-8 animate-pulse rounded-xs bg-charcoal-800" />
        </div>
        <div className="mt-5 h-7 w-2/3 animate-pulse rounded-xs bg-charcoal-800" />
        <div className="mt-3 h-3 w-1/2 animate-pulse rounded-xs bg-charcoal-800/80" />
        <div className="mt-4 space-y-2">
          <div className="h-3.5 w-full animate-pulse rounded-xs bg-charcoal-800/70" />
          <div className="h-3.5 w-5/6 animate-pulse rounded-xs bg-charcoal-800/70" />
        </div>
        <div className="mt-6 space-y-2 border-t border-charcoal-800 pt-4">
          <div className="h-3 w-3/4 animate-pulse rounded-xs bg-charcoal-800/60" />
          <div className="h-3 w-2/3 animate-pulse rounded-xs bg-charcoal-800/60" />
        </div>
      </div>
    </div>
  )
}

export function HeroGrid({
  heroes,
  isLoading = false,
  skeletonCount = 6,
  onResetFilters,
  hasActiveFilters = false,
}) {
  const { t } = useLanguage()

  if (isLoading) {
    return (
      <div role="status" aria-live="polite">
        <span className="sr-only">{t.directory.loadingLabel}</span>
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: skeletonCount }).map((_, index) => (
            <HeroCardSkeleton key={index} />
          ))}
        </div>
      </div>
    )
  }

  if (heroes.length === 0) {
    return (
      <div className="border border-bronze/35 bg-charcoal-950/90 px-6 py-16 text-center shadow-archival sm:px-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/25 bg-obsidian text-gold">
          <SearchX className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-6 text-2xl font-medium text-ivory sm:text-3xl">
          {t.directory.emptyTitle}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone-muted">
          {t.directory.emptyDescription}
        </p>
        {hasActiveFilters && onResetFilters && (
          <div className="mt-8">
            <Button variant="secondary" size="md" onClick={onResetFilters}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.directory.resetFilters}</span>
            </Button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {heroes.map((hero) => (
        <HeroCard key={hero.id} hero={hero} />
      ))}
    </div>
  )
}
