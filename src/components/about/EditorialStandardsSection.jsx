import {
  CheckCircle2,
  Copyright,
  FileSearch,
  HeartHandshake,
  Scale,
} from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { SectionHeading } from '../common/SectionHeading'

const STANDARD_ICONS = {
  sources: FileSearch,
  accuracy: CheckCircle2,
  respect: HeartHandshake,
  corrections: Scale,
  attribution: Copyright,
}

export function EditorialStandardsSection() {
  const { t } = useLanguage()
  const { standards } = t.aboutPage

  return (
    <section
      id="editorial-standards"
      className="border-b border-gold/15 bg-charcoal-950 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow={standards.eyebrow}
          title={standards.title}
          subtitle={standards.subtitle}
        />

        <div className="mt-12 space-y-6">
          {standards.items.map((item) => {
            const Icon = STANDARD_ICONS[item.id] ?? FileSearch
            return (
              <article
                key={item.id}
                id={`standard-${item.id}`}
                className="scroll-mt-28 border border-charcoal-700/85 bg-obsidian/90 p-7 shadow-archival transition-colors duration-300 hover:border-gold/40 sm:p-9"
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs tracking-[0.18em] text-gold/80">
                        {item.number}
                      </span>
                      <span
                        className="h-px w-6 bg-gold/40"
                        aria-hidden="true"
                      />
                      <Icon
                        className="h-4 w-4 text-gold"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 text-2xl font-medium text-ivory sm:text-[1.75rem]">
                      {item.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="text-sm leading-relaxed text-parchment/90 sm:text-base">
                      {item.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-charcoal-800 pt-5 text-sm leading-relaxed text-stone-muted">
                      {item.points.map((point, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold/80"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
