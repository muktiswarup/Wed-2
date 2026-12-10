/**
 * Cinematic envelope opening — GSAP timeline.
 * A royal envelope with a wax seal that lifts, flap opens, card slides out,
 * expands to full screen and hands over to the main experience.
 */
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { wedding } from '@/data/wedding';
import { CornerOrnament, SunMotif } from '@/components/ornaments';

export default function EnvelopeIntro({
  onFinished,
}: {
  onFinished: (startMusic: boolean) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [sealCracked, setSealCracked] = useState(false);
  const [opening, setOpening] = useState(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.env-flap', { transformOrigin: 'top center', rotateX: 0 });
      gsap.set('.env-card', { y: 90, opacity: 0 });
      gsap.set('.env-glow', { opacity: 0 });
      gsap.set('.seal', { scale: 1 });

      // Ambient idle float
      gsap.to('.env-float', {
        y: -10,
        duration: 2.6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      const tl = gsap.timeline({ paused: true });
      timelineRef.current = tl;
      tl
        // seal cracks and fades
        .to('.seal', { scale: 1.18, duration: 0.3, ease: 'power2.out' })
        .to('.seal', { scale: 0, opacity: 0, rotate: 20, duration: 0.55, ease: 'back.in(1.6)' }, '<35%')
        // flap swings open
        .to('.env-flap', { rotateX: -180, duration: 0.9, ease: 'power3.inOut' }, '-=0.25')
        .set('.env-flap', { zIndex: 1 })
        .set('.env-card', { zIndex: 2 })
        // glow bursts
        .to('.env-glow', { opacity: 1, duration: 0.5 }, '-=0.1')
        // card rises out
        .to('.env-card', { y: -120, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.2')
        // card zooms to fill screen
        .to('.env-card', { scale: 14, opacity: 0.0, duration: 1.1, ease: 'power3.in', delay: 0.35 })
        .to('.env-body', { opacity: 0, scale: 0.94, duration: 0.5 }, '<40%')
        .to('.env-glow', { opacity: 0, duration: 0.4 }, '<')
        .add(() => onFinished(true));
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    setSealCracked(true);
    timelineRef.current?.play();
  };

  const skip = () => onFinished(false);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#4a1420_0%,#32101C_55%,#1d0a11_100%)]"
    >
      {/* ambient vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_0%,rgba(0,0,0,0.55)_100%)]" />

      {/* floating heading */}
      <div className="env-float relative z-10 mb-10 px-6 text-center">
        <p className="text-[10px] sm:text-xs tracking-[0.5em] uppercase text-gold/80">
          The Wedding of
        </p>
        <h1 className="mt-3 font-script text-4xl sm:text-6xl text-gradient-gold leading-snug">
          {wedding.bride.name} <span className="text-2xl sm:text-4xl">&amp;</span> {wedding.groom.name}
        </h1>
        <p className="mt-3 font-serif italic text-champagne/80 text-sm sm:text-base tracking-wide">
          You have received a royal invitation
        </p>
      </div>

      {/* ENVELOPE */}
      <div className="relative z-10 [perspective:1200px]">
        <div className="env-glow pointer-events-none absolute -inset-16 z-20 rounded-full bg-[radial-gradient(circle,rgba(243,227,188,0.35),transparent_65%)] blur-2xl" />

        <div className="env-body relative h-52 w-[19.5rem] sm:h-60 sm:w-[23rem]">
          {/* card inside (peeking) */}
          <div className="env-card absolute inset-x-6 bottom-3 top-6 z-[2] rounded-sm bg-ivory shadow-[0_10px_50px_rgba(0,0,0,0.5)]">
            <div className="flex h-full flex-col items-center justify-center gap-2 border border-gold/30 m-2">
              <SunMotif className="h-6 w-6 text-gold-deep" />
              <p className="font-serif text-maroon text-lg">A &amp; A</p>
              <p className="text-[9px] tracking-[0.3em] uppercase text-gold-deep">12 . 12 . 2026</p>
            </div>
          </div>

          {/* envelope pocket */}
          <div className="absolute inset-0 z-[3] overflow-hidden rounded-md border border-gold/40 bg-gradient-to-b from-[#6e1e33] to-[#4a1420] shadow-[0_18px_60px_rgba(0,0,0,0.6)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,rgba(198,161,91,0.25),transparent_60%)]" />
            {/* pattachitra border */}
            <div className="absolute inset-2 rounded-sm border border-gold/25" />
            <CornerOrnament className="absolute left-1 top-1 h-8 w-8 text-gold/60" />
            <CornerOrnament className="absolute right-1 top-1 h-8 w-8 rotate-90 text-gold/60" />
            <CornerOrnament className="absolute bottom-1 right-1 h-8 w-8 rotate-180 text-gold/60" />
            <CornerOrnament className="absolute bottom-1 left-1 h-8 w-8 -rotate-90 text-gold/60" />
          </div>

          {/* flap */}
          <div className="env-flap absolute inset-x-0 top-0 z-[4] h-[55%] [transform-style:preserve-3d]">
            <svg viewBox="0 0 320 110" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M0 0 H320 V14 Q160 110 0 14 Z"
                fill="#5a1828"
                stroke="#C6A15B"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <path d="M0 0 H320 V8 Q160 78 0 8 Z" fill="#6e1e33" fillOpacity="0.9" />
            </svg>
          </div>

          {/* wax seal */}
          <button
            type="button"
            onClick={open}
            aria-label="Open your invitation"
            className="seal absolute left-1/2 top-[52%] z-[5] -translate-x-1/2 -translate-y-1/2"
          >
            <svg viewBox="0 0 100 100" className="h-20 w-20 sm:h-24 sm:w-24 drop-shadow-[0_6px_20px_rgba(0,0,0,0.55)]">
              <circle cx="50" cy="50" r="44" fill="#801F35" stroke="#C6A15B" strokeOpacity="0.7" strokeWidth="2" />
              <circle cx="50" cy="50" r="36" fill="none" stroke="#C6A15B" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 4" />
              <text x="50" y="64" textAnchor="middle" fontFamily="Georgia, serif" fontSize="38" fill="#E8D8B9">A</text>
            </svg>
          </button>
        </div>
      </div>

      {/* CTA / skip */}
      <div className="relative z-10 mt-10 flex flex-col items-center gap-4">
        {!opening && !sealCracked && (
          <button
            type="button"
            onClick={open}
            className="group relative rounded-full border border-gold/50 px-9 py-4 text-xs sm:text-sm uppercase tracking-[0.3em] text-gold-light transition-colors hover:text-gold-bright"
          >
            <span className="absolute inset-0 rounded-full bg-gold/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            Open Your Invitation
          </button>
        )}
        {opening && (
          <p className="animate-pulse text-[11px] uppercase tracking-[0.35em] text-gold/70">
            Unsealing…
          </p>
        )}
        <button
          type="button"
          onClick={skip}
          className="text-[11px] uppercase tracking-[0.25em] text-champagne/50 underline-offset-4 hover:text-champagne hover:underline"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}
