import { SquiggleUnderline } from '../illustrations/Doodles';

/**
 * Guaranteed-visible editorial section heading.
 * Uses pure, always-visible typography (never clipped by overflow-hidden or
 * trapped at opacity: 0 waiting on IntersectionObserver inside lazy sections).
 */
export function SectionHeading({
  title,
  subtitle,
  note,
  underlineColor = '#A65E4F',
  align = 'left',
  eyebrow,
  index,
}) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center mb-10' : 'max-w-4xl mb-9 sm:mb-11'}>
      {(index || eyebrow) && (
        <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
          {[index, eyebrow].filter(Boolean).join(' · ')}
        </p>
      )}

      <h2 className="font-serif text-4xl sm:text-5xl xl:text-[3.4rem] font-semibold tracking-[-0.025em] text-ink leading-[1.04]">
        {title}
      </h2>

      <div className={`mt-2 w-28 ${centered ? 'mx-auto' : ''}`}>
        <SquiggleUnderline color={underlineColor} />
      </div>

      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-charcoal/85 leading-relaxed">{subtitle}</p>
      )}
      {note && (
        <p className="mt-1.5 font-hand text-2xl text-terracotta">{note}</p>
      )}
    </div>
  );
}
