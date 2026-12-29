import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { LanguageSwitcher } from '../common/LanguageSwitcher'

function BrandMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      fill="none"
      className="h-8 w-8 shrink-0"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="4"
        fill="#111113"
        stroke="#C9A25E"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M20 7.5L28.5 16L20 32.5L11.5 16L20 7.5Z"
        stroke="#D8B97C"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="17" r="2.7" fill="#C9A25E" />
      <path
        d="M14.5 22.5H25.5"
        stroke="#C9A25E"
        strokeOpacity="0.6"
        strokeWidth="1"
      />
    </svg>
  )
}

export function Navbar() {
  const { t } = useLanguage()
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [openMenuPath, setOpenMenuPath] = useState(null)
  const mobileMenuOpen = openMenuPath === location.pathname

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/heroes', label: t.nav.heroes },
    { to: '/about', label: t.nav.about },
    { to: '/login', label: t.nav.login },
  ]

  const getDesktopLinkClass = ({ isActive }) =>
    `relative py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
      isActive
        ? 'text-gold-light after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-gold'
        : 'text-parchment/85 hover:text-gold-light'
    }`

  const getMobileLinkClass = ({ isActive }) =>
    `block border-l-2 py-2.5 pl-4 text-sm font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
      isActive
        ? 'border-gold text-gold-light bg-gold/5'
        : 'border-transparent text-parchment hover:border-bronze hover:text-ivory'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'border-b border-gold/20 bg-obsidian/96 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-obsidian/85 via-obsidian/45 to-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
        aria-label="Primary navigation"
      >
        <Link
          to="/"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <BrandMark />
          <div className="flex flex-col">
            <span className="whitespace-nowrap font-display text-lg font-semibold leading-none tracking-wide text-ivory transition-colors group-hover:text-gold-light sm:text-[1.35rem]">
              {t.brand.name}
            </span>
            <span className="mt-1 hidden text-[10px] uppercase tracking-[0.22em] text-gold/80 sm:block">
              {t.brand.subtitle}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <div className="flex items-center gap-7">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={getDesktopLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <span className="h-5 w-px bg-charcoal-700" aria-hidden="true" />
          <LanguageSwitcher />
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() =>
              setOpenMenuPath((prev) =>
                prev === location.pathname ? null : location.pathname
              )
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-xs border border-gold/25 bg-charcoal-950/80 text-ivory transition-colors hover:border-gold hover:text-gold-light cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-gold/15 bg-obsidian/98 px-5 pb-6 pt-3 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={getMobileLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
