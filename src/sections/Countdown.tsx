import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PartyPopper } from 'lucide-react';
import { wedding } from '@/data/wedding';
import { SectionHeading } from '@/components/ornaments';

function useCountdown(targetISO: string) {
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = target - now;
  const past = diff <= 0;
  const total = Math.max(0, diff);
  return {
    past,
    days: Math.floor(total / 86400000),
    hours: Math.floor((total % 86400000) / 3600000),
    minutes: Math.floor((total % 3600000) / 60000),
    seconds: Math.floor((total % 60000) / 1000),
  };
}

function Digit({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-lg border border-gold/30 bg-burgundy/60 shadow-[inset_0_1px_0_rgba(232,216,185,0.15),0_10px_30px_rgba(0,0,0,0.35)] sm:h-20 sm:w-20">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={display}
            initial={{ y: 22, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -22, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-2xl text-gold-light sm:text-4xl"
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-[9px] uppercase tracking-[0.3em] text-champagne/70 sm:text-[10px]">
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const { past, days, hours, minutes, seconds } = useCountdown(wedding.weddingDateISO);

  return (
    <section id="countdown" className="relative py-24 sm:py-28">
      <SectionHeading eyebrow="Counting Down To Forever" title="The Big Day" titleOdia="ଶୁଭ ବେଳ" />

      {past ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-12 max-w-xl px-6 text-center"
        >
          <PartyPopper className="mx-auto h-10 w-10 text-gold" />
          <p className="mt-4 font-script text-4xl text-gradient-gold sm:text-5xl">
            The celebrations have begun!
          </p>
          <p className="mt-3 text-sm text-ivory/80">
            Thank you for your love and blessings. Welcome to the wedding of {wedding.bride.name} &amp; {wedding.groom.name}.
          </p>
        </motion.div>
      ) : (
        <div className="mt-12 flex items-start justify-center gap-2 px-4 sm:gap-5">
          <Digit value={days} label="Days" />
          <span className="mt-5 font-serif text-xl text-gold/60 sm:mt-8">:</span>
          <Digit value={hours} label="Hours" />
          <span className="mt-5 font-serif text-xl text-gold/60 sm:mt-8">:</span>
          <Digit value={minutes} label="Minutes" />
          <span className="mt-5 font-serif text-xl text-gold/60 sm:mt-8">:</span>
          <Digit value={seconds} label="Seconds" />
        </div>
      )}
    </section>
  );
}
