import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { wedding } from '@/data/wedding';
const EnvelopeIntro = lazy(() => import('@/components/EnvelopeIntro'));
import AmbientCanvas from '@/components/AmbientCanvas';
import MusicToggle from '@/components/MusicToggle';
import Hero from '@/sections/Hero';
import Invitation from '@/sections/Invitation';
import Countdown from '@/sections/Countdown';
import Events from '@/sections/Events';
import Venue from '@/sections/Venue';
import Gallery from '@/sections/Gallery';
import Rsvp from '@/sections/Rsvp';
import Closing from '@/sections/Closing';
import { music } from '@/lib/music';
import { useSmoothScroll, getLenis } from '@/hooks/useSmoothScroll';

export default function App() {
  const [phase, setPhase] = useState<'intro' | 'revealing' | 'main'>('intro');

  useSmoothScroll(phase === 'main');

  // Lock scroll while the intro plays
  useEffect(() => {
    document.body.style.overflow = phase === 'main' ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  const handleIntroFinished = (startMusic: boolean) => {
    setPhase('revealing');
    if (startMusic) music.start(); // user gesture happened — allowed by browsers
    window.scrollTo(0, 0);
    // Let the overlay fade, then enable the main experience
    setTimeout(() => setPhase('main'), 300);
  };

  const revealing = phase !== 'intro';

  return (
    <div className="relative min-h-screen bg-maroon">
      <AnimatePresence>
        {phase !== 'main' && (
          <motion.div
            key="intro"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className={phase === 'revealing' ? 'pointer-events-none' : ''}
          >
            <Suspense fallback={null}>
              <EnvelopeIntro onFinished={handleIntroFinished} />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      {revealing && (
        <motion.main
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <Hero />
          <Invitation />
          <Countdown />
          <Events />
          <Venue />
          <Gallery />
          <Rsvp />
          <Closing />

          {/* soft bottom gradient */}
          <div className="pointer-events-none h-24 bg-gradient-to-b from-transparent to-black/40" />
        </motion.main>
      )}

      {phase === 'main' && <AmbientCanvas petalCount={12} />}
      {phase === 'main' && <MusicToggle />}
      {phase === 'main' && (
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            const lenis = getLenis();
            if (lenis) lenis.scrollTo(0);
            else window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Back to top"
          className="fixed bottom-20 right-5 z-50 hidden h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-maroon/80 text-gold-light backdrop-blur-md sm:flex"
        >
          ↑
        </a>
      )}
    </div>
  );
}
