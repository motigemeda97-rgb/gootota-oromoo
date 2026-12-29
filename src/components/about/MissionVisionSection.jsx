import { Compass, Eye } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

export function MissionVisionSection() {
  const { t } = useLanguage()
  const { mission, vision } = t.aboutPage

  const cards = [
    { id: 'mission', icon: Compass, content: mission },
    { id: 'vision', icon: Eye, content: vision },
  ]

  return (
    <section
      id="mission-vision"
      className="border-b border-gold/15 bg-charcoal-950 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {cards.map(({ id, icon: Icon, content }) => (
            <article
              key={id}
              className="relative flex flex-col border border-charcoal-700/85 bg-charcoal-900/50 p-8 shadow-archival transition-colors duration-300 hover:border-gold/40 sm:p-10"
            >
              <div className="flex items-center justify-between gap-4 border-b border-charcoal-800 pb-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
                  {content.eyebrow}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xs border border-gold/30 bg-obsidian text-gold">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              <h2 className="mt-6 text-3xl font-medium text-ivory sm:text-[2.25rem]">
                {content.title}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-parchment/85 sm:text-base">
                {content.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
