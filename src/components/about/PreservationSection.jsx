import { BookOpen, Image, Info, Mic, ScrollText } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { SectionHeading } from '../common/SectionHeading'

const PRESERVATION_ICONS = {
  biographies: BookOpen,
  documents: ScrollText,
  oral: Mic,
  media: Image,
}

export function PreservationSection() {
  const { t } = useLanguage()
  const { preservation } = t.aboutPage

  return (
    <section
      id="preservation"
      className="border-b border-gold/15 bg-charcoal-950 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={preservation.eyebrow}
              title={preservation.title}
              subtitle={preservation.subtitle}
            />

            <div className="mt-8 flex items-start gap-3 border-l-2 border-gold/55 bg-charcoal-900/60 px-4 py-3.5">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-stone-muted sm:text-sm">
                {preservation.note}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden border border-gold/15 bg-gold/15 sm:grid-cols-2 lg:col-span-7">
            {preservation.items.map((item) => {
              const Icon = PRESERVATION_ICONS[item.id] ?? ScrollText
              return (
                <article
                  key={item.id}
                  className="flex flex-col bg-charcoal-950 p-7 transition-colors duration-300 hover:bg-charcoal-900/90"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xs border border-charcoal-700 bg-obsidian text-gold">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-medium text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-muted">
                    {item.description}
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
