import { Shield } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

export function AboutHeroSection() {
  const { t } = useLanguage()
  const { hero } = t.aboutPage

  return (
    <section className="relative overflow-hidden border-b border-gold/15 bg-obsidian pb-20 pt-32 archival-grain sm:pb-24 sm:pt-36">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(201,162,94,0.09),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 animate-fade-up">
            <span className="gold-rule-left h-px w-10" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              {hero.eyebrow}
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight text-ivory animate-fade-up animation-delay-150 sm:text-5xl lg:text-[3.5rem]">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-parchment/85 animate-fade-up animation-delay-300 sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="mt-10 flex items-start gap-3 border border-bronze/40 bg-charcoal-950/90 px-5 py-4 animate-fade-in animation-delay-450">
            <Shield
              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-stone-muted sm:text-sm">
              {hero.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
