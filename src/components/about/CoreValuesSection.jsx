import {
  Archive,
  Eye,
  Globe2,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { SectionHeading } from '../common/SectionHeading'

const VALUE_ICONS = {
  integrity: ShieldCheck,
  respect: HeartHandshake,
  bilingual: Globe2,
  transparency: Eye,
  preservation: Archive,
}

export function CoreValuesSection() {
  const { t } = useLanguage()
  const { values } = t.aboutPage

  return (
    <section
      id="core-values"
      className="border-b border-gold/15 bg-obsidian py-20 archival-grain sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow={values.eyebrow}
          title={values.title}
          subtitle={values.subtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.items.map((item) => {
            const Icon = VALUE_ICONS[item.id] ?? ShieldCheck
            return (
              <article
                key={item.id}
                className="group flex flex-col border border-charcoal-700/80 bg-charcoal-950/90 p-7 transition-colors duration-300 hover:border-gold/45 hover:bg-charcoal-900/80"
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xs border border-gold/30 bg-obsidian text-gold transition-colors duration-300 group-hover:border-gold group-hover:text-gold-light">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-medium text-ivory">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-muted">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
