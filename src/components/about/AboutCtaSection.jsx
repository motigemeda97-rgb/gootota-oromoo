import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { Button } from '../common/Button'

export function AboutCtaSection() {
  const { t } = useLanguage()
  const { cta } = t.aboutPage

  return (
    <section className="relative overflow-hidden bg-obsidian py-20 archival-grain sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(201,162,94,0.08),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <div className="border border-gold/25 bg-charcoal-950/90 px-7 py-14 text-center shadow-archival sm:px-12">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold/55" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              {cta.eyebrow}
            </span>
            <span className="h-px w-8 bg-gold/55" aria-hidden="true" />
          </div>

          <h2 className="mt-4 text-3xl font-medium text-ivory sm:text-4xl lg:text-[2.5rem]">
            {cta.title}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-stone-muted sm:text-base">
            {cta.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button to="/heroes" variant="primary" size="lg">
              <span>{cta.primaryAction}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/" variant="secondary" size="lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{cta.secondaryAction}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
