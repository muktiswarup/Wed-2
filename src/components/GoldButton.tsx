import { motion } from 'framer-motion';

export function GoldButton({
  children,
  onClick,
  href,
  variant = 'solid',
  className = '',
  ariaLabel,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'solid' | 'outline';
  className?: string;
  ariaLabel?: string;
}) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[13px] sm:text-sm font-medium tracking-[0.18em] uppercase transition-colors duration-300 select-none';
  const styles =
    variant === 'solid'
      ? 'bg-gradient-to-b from-gold-bright to-gold text-maroon shadow-[0_8px_28px_rgba(198,161,91,0.35)]'
      : 'border border-gold/60 text-gold-light hover:text-gold-bright';

  const inner = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full"
        whileHover={{ boxShadow: '0 0 0 1px rgba(243,227,188,0.7) inset' }}
      />
    </>
  );

  const cls = `${base} ${styles} ${className}`;
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cls}
      whileTap={{ scale: 0.96 }}
    >
      {inner}
    </motion.button>
  );
}
