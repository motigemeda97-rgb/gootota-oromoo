import { Clock } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { SectionHeading } from '../common/SectionHeading'

export function ContributionProcessSection() {
  const { t } = useLanguage()
  const { process } = t.aboutPage

  return (
    <section
      id="how-it-works"
      className="border-b border-gold/15 bg-obsidian py-20 archival-grain sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow={process.eyebrow}
          title={process.title}
          subtitle={process.subtitle}
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step) => (
            <article
              key={step.number}
              className="relative flex flex-col border border-charcoal-700/85 bg-charcoal-950/90 p-7 transition-colors duration-300 hover:border-gold/45"
            >
              <span className="font-display text-4xl font-light text-gold/70">
                {step.number}
              </span>
              <div className="gold-rule-left my-4 h-px w-full" aria-hidden="true" />
              <h3 className="text-xl font-medium text-ivory">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-muted">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-2.5 border border-bronze/35 bg-charcoal-950/80 px-5 py-3.5 text-center sm:items-center">
          <Clock
            className="mt-0.5 h-4 w-4 shrink-0 text-gold sm:mt-0"
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed text-stone-muted sm:text-sm">
            {process.futureNotice}
          </p>
        </div>
      </div>
    </section>
  )
}
