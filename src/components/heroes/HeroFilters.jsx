import { ChevronDown, RotateCcw, Search, X } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { HERO_CATEGORIES, HISTORICAL_PERIODS } from '../../data/placeholderContent'

export function HeroFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedPeriod,
  onPeriodChange,
  onResetFilters,
  resultCount,
  totalCount,
  hasActiveFilters,
}) {
  const { t } = useLanguage()

  return (
    <div className="border border-gold/18 bg-charcoal-950/90 p-5 shadow-archival sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        {/* Search input */}
        <div className="sm:col-span-2 lg:col-span-5">
          <label
            htmlFor="hero-search"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-gold"
          >
            {t.directory.searchLabel}
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-dim"
              aria-hidden="true"
            />
            <input
              id="hero-search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={t.directory.searchPlaceholder}
              className="w-full rounded-xs border border-charcoal-700 bg-obsidian py-2.5 pl-10 pr-10 text-sm text-ivory placeholder:text-stone-dim transition-colors duration-200 focus:border-gold focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label={t.directory.clearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-xs p-1 text-stone-muted transition-colors hover:text-gold-light cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category select */}
        <div className="lg:col-span-3">
          <label
            htmlFor="hero-category"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-gold"
          >
            {t.directory.categoryLabel}
          </label>
          <div className="relative">
            <select
              id="hero-category"
              value={selectedCategory}
              onChange={(event) => onCategoryChange(event.target.value)}
              className="archival-select w-full rounded-xs border border-charcoal-700 bg-obsidian py-2.5 pl-3.5 pr-9 text-sm text-ivory transition-colors duration-200 focus:border-gold focus:outline-none cursor-pointer"
            >
              <option value="all">{t.directory.allCategories}</option>
              {HERO_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {t.directory.categories[category]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-dim"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Historical period select */}
        <div className="lg:col-span-4">
          <label
            htmlFor="hero-period"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-gold"
          >
            {t.directory.periodLabel}
          </label>
          <div className="relative">
            <select
              id="hero-period"
              value={selectedPeriod}
              onChange={(event) => onPeriodChange(event.target.value)}
              className="archival-select w-full rounded-xs border border-charcoal-700 bg-obsidian py-2.5 pl-3.5 pr-9 text-sm text-ivory transition-colors duration-200 focus:border-gold focus:outline-none cursor-pointer"
            >
              <option value="all">{t.directory.allPeriods}</option>
              {HISTORICAL_PERIODS.map((period) => (
                <option key={period} value={period}>
                  {t.directory.periods[period]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-dim"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Results count & reset bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-charcoal-800 pt-4">
        <p className="text-xs text-stone-muted">
          {t.directory.showingPrefix}{' '}
          <span className="font-medium text-gold-light">{resultCount}</span>{' '}
          {t.directory.showingOf}{' '}
          <span className="font-medium text-parchment">{totalCount}</span>{' '}
          {t.directory.showingSuffix}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-gold transition-colors hover:text-gold-light cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.directory.resetFilters}</span>
          </button>
        )}
      </div>
    </div>
  )
}
