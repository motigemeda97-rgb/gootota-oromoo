import { ArrowUpRight, Landmark, Mic, ScrollText, Users } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { PlaceholderBadge } from '../common/PlaceholderBadge'
import { SectionHeading } from '../common/SectionHeading'

const CATEGORY_ICONS = {
  biographies: Users,
  documents: ScrollText,
  'oral-history': Mic,
  heritage: Landmark,
}

export function ArchivePillarsSection() {
  const { t } = useLanguage()

  return (
    <section
      id="historical-archive"
      className="relative border-t border-gold/15 bg-charcoal-950 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow={t.archive.eyebrow}
          title={t.archive.title}
          subtitle={t.archive.subtitle}
          align="center"
        />

        <div className="mt-14 grid gap-px overflow-hidden border border-gold/15 bg-gold/15 sm:grid-cols-2">
          {t.archive.categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? ScrollText
            return (
              <article
                key={category.id}
                className="group relative flex flex-col justify-between bg-charcoal-950 p-8 transition-colors duration-300 hover:bg-charcoal-900/90 sm:p-10"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-4xl font-light text-gold/35 transition-colors duration-300 group-hover:text-gold/75">
                      {category.index}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xs border border-charcoal-700 bg-obsidian text-gold transition-colors duration-300 group-hover:border-gold/45">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-6 text-2xl font-medium text-ivory sm:text-[1.75rem]">
                    {category.title}
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-muted">
                    {category.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-charcoal-800 pt-5">
                  <PlaceholderBadge label={t.archive.recordStatus} />
                  <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-stone-dim">
                    <span>{t.badges.comingSoon}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </article>
            )
          })}
        </div>

        <p className="mt-8 text-center text-xs leading-relaxed text-stone-dim sm:text-sm">
          {t.archive.browseNote}
        </p>
      </div>
    </section>
  )
}
