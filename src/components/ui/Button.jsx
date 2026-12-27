import { playClickPop, playHoverTick } from '../../utils/sfx';

export function Button({
  variant = 'primary',
  className = '',
  as: Tag = 'button',
  onClick,
  onMouseEnter,
  children,
  ...props
}) {
  const variants = {
    primary:
      'border-2 border-ink bg-terracotta text-paper shadow-ink-sm hover:-translate-y-0.5 hover:shadow-ink',
    secondary:
      'border-2 border-ink bg-paper text-ink shadow-ink-sm hover:-translate-y-0.5 hover:bg-mustard/35 hover:shadow-ink',
    ghost: 'border border-transparent text-charcoal hover:text-ink hover:bg-linen',
  };

  const handleClick = (e) => {
    playClickPop();
    if (onClick) onClick(e);
  };

  const handleEnter = (e) => {
    playHoverTick();
    if (onMouseEnter) onMouseEnter(e);
  };

  return (
    <Tag
      onClick={handleClick}
      onMouseEnter={handleEnter}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition duration-150 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
