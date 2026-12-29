import { Globe } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { LANGUAGES } from '../../i18n/translations'

export function LanguageSwitcher({ className = '' }) {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-sm border border-gold/25 bg-charcoal-950/80 p-1 ${className}`}
      role="group"
      aria-label={t.nav.languageLabel}
    >
      <Globe className="ml-1.5 h-3.5 w-3.5 text-gold/80" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLanguage(LANGUAGES.OM)}
        aria-pressed={language === LANGUAGES.OM}
        className={`rounded-xs px-2 py-1 text-[11px] font-medium tracking-[0.14em] transition-all duration-200 cursor-pointer ${
          language === LANGUAGES.OM
            ? 'bg-gold text-obsidian'
            : 'text-stone-muted hover:text-ivory'
        }`}
        title="Afaan Oromoo"
      >
        OM
      </button>
      <button
        type="button"
        onClick={() => setLanguage(LANGUAGES.EN)}
        aria-pressed={language === LANGUAGES.EN}
        className={`rounded-xs px-2 py-1 text-[11px] font-medium tracking-[0.14em] transition-all duration-200 cursor-pointer ${
          language === LANGUAGES.EN
            ? 'bg-gold text-obsidian'
            : 'text-stone-muted hover:text-ivory'
        }`}
        title="English"
      >
        EN
      </button>
    </div>
  )
}
