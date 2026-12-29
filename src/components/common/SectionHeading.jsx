export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center'

  return (
    <div
      className={`${
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'
      } ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 flex items-center gap-3 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span
            className={`h-px w-8 ${
              isCentered ? 'bg-gold/55' : 'gold-rule-left w-10'
            }`}
            aria-hidden="true"
          />
          <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
            {eyebrow}
          </span>
          {isCentered && (
            <span className="h-px w-8 bg-gold/55" aria-hidden="true" />
          )}
        </div>
      )}
      <h2 className="text-3xl font-medium leading-[1.12] text-ivory sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-stone-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  )
}
