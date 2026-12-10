import { motion } from 'framer-motion';

/** Pattachitra-inspired corner ornament (SVG, strokes only — very light). */
export function CornerOrnament({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden>
      <path
        d="M2 60 Q2 2 60 2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M2 78 Q4 22 46 8 Q20 26 22 46 Q10 40 2 44 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <circle cx="14" cy="14" r="3" stroke="currentColor" strokeWidth="1.2" />
      <path d="M20 34 Q30 28 34 20" stroke="currentColor" strokeWidth="1" />
      <circle cx="36" cy="16" r="1.6" fill="currentColor" />
      <circle cx="26" cy="30" r="1.2" fill="currentColor" />
    </svg>
  );
}

/** Lotus motif divider. */
export function LotusDivider({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 40" fill="none" className={className} aria-hidden>
      <g stroke="currentColor" strokeWidth="1.1">
        <line x1="10" y1="20" x2="70" y2="20" opacity="0.6" />
        <line x1="150" y1="20" x2="210" y2="20" opacity="0.6" />
        <circle cx="8" cy="20" r="1.8" fill="currentColor" stroke="none" />
        <circle cx="212" cy="20" r="1.8" fill="currentColor" stroke="none" />
        <path d="M110 8 Q118 20 110 32 Q102 20 110 8Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M110 10 Q99 16 96 27 Q106 25 110 16Z" fill="currentColor" fillOpacity="0.18" />
        <path d="M110 10 Q121 16 124 27 Q114 25 110 16Z" fill="currentColor" fillOpacity="0.18" />
        <path d="M96 27 Q88 24 84 18" strokeLinecap="round" />
        <path d="M124 27 Q132 24 136 18" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Small decorative sun (Konark-inspired) motif. */
export function SunMotif({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden>
      <g stroke="currentColor" strokeWidth="1.2">
        <circle cx="30" cy="30" r="9" />
        <circle cx="30" cy="30" r="3.5" fill="currentColor" fillOpacity="0.4" stroke="none" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          const x1 = 30 + Math.cos(a) * 12;
          const y1 = 30 + Math.sin(a) * 12;
          const x2 = 30 + Math.cos(a) * 17;
          const y2 = 30 + Math.sin(a) * 17;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeLinecap="round" />;
        })}
      </g>
    </svg>
  );
}

/** Peacock feather accent. */
export function FeatherMotif({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 90" fill="none" className={className} aria-hidden>
      <g stroke="currentColor" strokeWidth="1">
        <path d="M20 88 Q20 40 20 12" strokeLinecap="round" />
        <ellipse cx="20" cy="22" rx="9" ry="13" fill="currentColor" fillOpacity="0.2" />
        <ellipse cx="20" cy="22" rx="4.5" ry="6.5" fill="currentColor" fillOpacity="0.45" />
        <path d="M20 35 Q12 50 14 66" strokeLinecap="round" opacity="0.7" />
        <path d="M20 35 Q28 50 26 66" strokeLinecap="round" opacity="0.7" />
        <path d="M20 44 Q15 56 17 72" strokeLinecap="round" opacity="0.5" />
        <path d="M20 44 Q25 56 23 72" strokeLinecap="round" opacity="0.5" />
      </g>
    </svg>
  );
}

/** Reveal-on-scroll wrapper used across sections. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Section heading with ornament. */
export function SectionHeading({
  eyebrow,
  title,
  titleOdia,
}: {
  eyebrow: string;
  title: string;
  titleOdia?: string;
}) {
  return (
    <Reveal className="text-center px-6">
      <p className="text-gold text-[11px] sm:text-xs tracking-[0.4em] uppercase font-medium">
        {eyebrow}
      </p>
      <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mt-3 text-gradient-gold leading-tight">
        {title}
      </h2>
      {titleOdia && (
        <p className="font-odia text-champagne/70 mt-2 text-sm">{titleOdia}</p>
      )}
      <LotusDivider className="w-44 sm:w-56 mx-auto mt-4 text-gold" />
    </Reveal>
  );
}
