import { useEffect, useMemo, useState } from 'react'
import { Info } from 'lucide-react'
import { SectionHeading } from '../components/common/SectionHeading'
import { HeroFilters } from '../components/heroes/HeroFilters'
import { HeroGrid } from '../components/heroes/HeroGrid'
import { useLanguage } from '../context/LanguageContext'
import { PLACEHOLDER_HERO_RECORDS } from '../data/placeholderContent'

const INITIAL_LOAD_DELAY_MS = 260

export function HeroesPage() {
  const { t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPeriod, setSelectedPeriod] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  // Brief initial loading skeleton to keep the UI ready for future async Supabase queries.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false)
    }, INITIAL_LOAD_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [])

  const filteredHeroes = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return PLACEHOLDER_HERO_RECORDS.filter((hero) => {
      const matchesCategory =
        selectedCategory === 'all' || hero.category === selectedCategory
      const matchesPeriod =
        selectedPeriod === 'all' || hero.period === selectedPeriod

      if (!normalizedQuery) {
        return matchesCategory && matchesPeriod
      }

      const nameEn = hero.name?.en?.toLowerCase() ?? ''
      const nameOm = hero.name?.om?.toLowerCase() ?? ''
      const referenceCode = hero.referenceCode?.toLowerCase() ?? ''
      const matchesSearch =
        nameEn.includes(normalizedQuery) ||
        nameOm.includes(normalizedQuery) ||
        referenceCode.includes(normalizedQuery)

      return matchesCategory && matchesPeriod && matchesSearch
    })
  }, [searchQuery, selectedCategory, selectedPeriod])

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedPeriod !== 'all'

  function handleResetFilters() {
    setSearchQuery('')
    setSelectedCategory('all')
    setSelectedPeriod('all')
  }

  return (
    <section className="min-h-screen bg-obsidian pb-24 pt-32 archival-grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Page header */}
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow={t.directory.eyebrow}
            title={t.directory.title}
            subtitle={t.directory.subtitle}
          />
        </div>

        {/* Transparent placeholder notice */}
        <div className="mt-8 flex items-start gap-3 border border-bronze/40 bg-charcoal-950/85 px-5 py-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-parchment/80 sm:text-sm">
            {t.directory.notice}
          </p>
        </div>

        {/* Search & filter controls */}
        <div className="mt-10">
          <HeroFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedPeriod={selectedPeriod}
            onPeriodChange={setSelectedPeriod}
            onResetFilters={handleResetFilters}
            resultCount={isLoading ? 0 : filteredHeroes.length}
            totalCount={PLACEHOLDER_HERO_RECORDS.length}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        {/* Responsive hero directory grid */}
        <div className="mt-10">
          <HeroGrid
            heroes={filteredHeroes}
            isLoading={isLoading}
            skeletonCount={PLACEHOLDER_HERO_RECORDS.length}
            onResetFilters={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>
      </div>
    </section>
  )
}
