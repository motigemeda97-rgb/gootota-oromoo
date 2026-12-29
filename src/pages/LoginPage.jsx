import { ArrowLeft, Database, ShieldAlert } from 'lucide-react'
import { Button } from '../components/common/Button'
import { PlaceholderBadge } from '../components/common/PlaceholderBadge'
import { useLanguage } from '../context/LanguageContext'
import { isSupabaseConfigured } from '../lib/supabase'

export function LoginPage() {
  const { t } = useLanguage()

  return (
    <section className="flex min-h-[78vh] items-center bg-obsidian px-5 pb-20 pt-32 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-2xl border border-gold/20 bg-charcoal-950/90 p-8 text-center shadow-archival sm:p-12">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xs border border-gold/30 bg-obsidian text-gold">
          <ShieldAlert className="h-5 w-5" aria-hidden="true" />
        </div>

        <div className="mt-6 flex justify-center">
          <PlaceholderBadge label={t.badges.comingSoon} />
        </div>

        <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
          {t.pages.login.eyebrow}
        </p>

        <h1 className="mt-3 text-4xl font-medium text-ivory sm:text-5xl">
          {t.pages.login.title}
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-stone-muted sm:text-base">
          {t.pages.login.description}
        </p>

        <div className="mx-auto mt-7 flex max-w-lg items-start gap-3 border border-bronze/40 bg-charcoal-900/70 p-4 text-left text-xs leading-relaxed text-parchment/85">
          <Database className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          <span>
            {isSupabaseConfigured
              ? t.pages.login.statusConfigured
              : t.pages.login.statusMissing}
          </span>
        </div>

        <div className="mt-9">
          <Button to="/" variant="secondary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.pages.login.backHome}</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
