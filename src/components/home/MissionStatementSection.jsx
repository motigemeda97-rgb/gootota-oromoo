import { BookOpen, Globe2, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { SectionHeading } from '../common/SectionHeading'

const PILLAR_ICONS = {
  verified: ShieldCheck,
  bilingual: Globe2,
  stewardship: BookOpen,
}

export function MissionStatementSection() {
  const { t } = useLanguage()

  return (
    <section
      id="mission"
      className="relative border-t border-gold/15 bg-charcoal-950 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={t.mission.eyebrow}
              title={t.mission.title}
              subtitle={t.mission.description}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1 xl:grid-cols-3">
            {t.mission.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] ?? ShieldCheck
              return (
                <article
                  key={pillar.id}
                  className="group flex flex-col border border-charcoal-700/80 bg-charcoal-900/60 p-6 transition-colors duration-300 hover:border-gold/40 hover:bg-charcoal-900"
                >
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xs border border-gold/30 bg-obsidian text-gold transition-colors duration-300 group-hover:border-gold group-hover:text-gold-light">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-medium text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-muted">
                    {pillar.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
