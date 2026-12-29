import { Link } from 'react-router-dom'

const VARIANTS = {
  primary:
    'bg-gold text-obsidian hover:bg-gold-light border border-gold-light/40 shadow-[0_8px_30px_-10px_rgba(201,162,94,0.4)]',
  secondary:
    'bg-charcoal-900/70 text-ivory border border-gold/35 hover:border-gold hover:bg-charcoal-800/90 hover:text-gold-light',
  ghost:
    'bg-transparent text-parchment border border-transparent hover:text-gold-light hover:bg-charcoal-900/60',
}

const SIZES = {
  sm: 'px-4 py-2 text-xs tracking-[0.14em]',
  md: 'px-6 py-3 text-xs tracking-[0.16em]',
  lg: 'px-7 py-3.5 text-xs tracking-[0.18em]',
}

export function Button({
  to,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2.5 rounded-sm font-medium uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer',
    VARIANTS[variant] ?? VARIANTS.primary,
    SIZES[size] ?? SIZES.md,
    className,
  ].join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
