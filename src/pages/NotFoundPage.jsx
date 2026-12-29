import { ArrowLeft } from 'lucide-react'
import { Button } from '../components/common/Button'
import { useLanguage } from '../context/LanguageContext'

export function NotFoundPage() {
  const { t } = useLanguage()

  return (
    <section className="flex min-h-[78vh] items-center bg-obsidian px-5 pb-20 pt-32 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-xl border border-gold/20 bg-charcoal-950/90 p-8 text-center shadow-archival sm:p-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
          {t.pages.notFound.eyebrow}
        </p>
        <h1 className="mt-4 text-4xl font-medium text-ivory sm:text-5xl">
          {t.pages.notFound.title}
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-stone-muted">
          {t.pages.notFound.description}
        </p>
        <div className="mt-9">
          <Button to="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.pages.notFound.backHome}</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
