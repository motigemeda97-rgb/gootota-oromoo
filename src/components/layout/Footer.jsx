import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/heroes', label: t.nav.heroes },
    { to: '/about', label: t.nav.about },
    { to: '/login', label: t.nav.login },
  ]

  return (
    <footer className="border-t border-gold/15 bg-charcoal-950">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-2xl font-semibold tracking-wide text-ivory transition-colors hover:text-gold-light"
            >
              {t.brand.name}
            </Link>
            <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-gold/80">
              {t.brand.subtitle}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-stone-muted">
              {t.footer.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-parchment/80 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              {t.footer.statusTitle}
            </h3>
            <div className="mt-5 rounded-xs border border-bronze/35 bg-charcoal-900/60 p-4">
              <p className="text-xs leading-relaxed text-stone-muted">
                {t.footer.statusText}
              </p>
            </div>
          </div>
        </div>

        <div className="gold-rule mt-12 h-px w-full" aria-hidden="true" />

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-stone-dim sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {t.footer.copyright}
          </p>
          <p className="tracking-wide text-stone-muted">
            {t.footer.languageNote}
          </p>
        </div>
      </div>
    </footer>
  )
}
