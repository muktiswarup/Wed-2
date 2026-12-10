import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { wedding } from '@/data/wedding';
import { CornerOrnament, FeatherMotif, LotusDivider } from '@/components/ornaments';

const nameVariants = {
  hidden: { opacity: 0, y: 40, letterSpacing: '0.3em' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    letterSpacing: '0.05em',
    transition: { delay: 0.4 + i * 0.35, duration: 1.2, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);

  const date = new Date(wedding.weddingDateISO);

  return (
    <section ref={ref} id="hero" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      {/* parallax background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <img
          src={wedding.heroImage}
          alt=""
          className="h-[120%] w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-maroon/85 via-burgundy/70 to-maroon" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(198,161,91,0.14),transparent_60%)]" />
      </motion.div>

      {/* ornaments */}
      <CornerOrnament className="absolute left-2 top-2 h-14 w-14 text-gold/50 sm:left-5 sm:top-5 sm:h-24 sm:w-24" />
      <CornerOrnament className="absolute right-2 top-2 h-14 w-14 rotate-90 text-gold/50 sm:right-5 sm:top-5 sm:h-24 sm:w-24" />
      <CornerOrnament className="absolute bottom-2 left-2 h-14 w-14 -rotate-90 text-gold/50 sm:bottom-5 sm:left-5 sm:h-24 sm:w-24" />
      <CornerOrnament className="absolute bottom-2 right-2 h-14 w-14 rotate-180 text-gold/50 sm:bottom-5 sm:right-5 sm:h-24 sm:w-24" />

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 flex flex-col items-center px-6 py-24 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="flex items-center gap-3"
        >
          <FeatherMotif className="h-10 w-5 text-gold/70" />
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.45em] text-gold-light/90">
            Together with their families
          </p>
          <FeatherMotif className="h-10 w-5 -scale-x-100 text-gold/70" />
        </motion.div>

        <motion.h1
          custom={0}
          variants={nameVariants}
          initial="hidden"
          animate="visible"
          className="mt-6 font-script text-[3.4rem] leading-[1.1] text-gradient-gold sm:text-7xl md:text-8xl"
        >
          {wedding.bride.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="my-1 flex items-center gap-4"
        >
          <span className="h-px w-10 bg-gold/60 sm:w-16" />
          <span className="font-serif text-2xl italic text-champagne sm:text-3xl">&amp;</span>
          <span className="h-px w-10 bg-gold/60 sm:w-16" />
        </motion.div>

        <motion.h1
          custom={1}
          variants={nameVariants}
          initial="hidden"
          animate="visible"
          className="font-script text-[3.4rem] leading-[1.1] text-gradient-gold sm:text-7xl md:text-8xl"
        >
          {wedding.groom.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-6 max-w-md font-body text-sm font-light leading-relaxed text-ivory/90 sm:text-base"
        >
          Joyfully invite you to celebrate their wedding
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.9 }}
          className="mt-8"
        >
          <p className="text-[10px] uppercase tracking-[0.4em] text-gold/80">Save the date</p>
          <p className="mt-2 font-serif text-xl tracking-wide text-ivory sm:text-2xl">
            {date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
          <LotusDivider className="mx-auto mt-4 w-48 text-gold" />
          <p className="font-odia text-xs text-champagne/70">{wedding.muhuratOdia}</p>
        </motion.div>
      </motion.div>

      {/* scroll indicator */}
      <motion.a
        href="#invitation"
        aria-label="Scroll to invitation"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 text-gold/80"
        >
          <span className="text-[9px] uppercase tracking-[0.35em]">Scroll</span>
          <ChevronDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  );
}
