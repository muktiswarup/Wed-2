import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages } from 'lucide-react';
import { wedding } from '@/data/wedding';
import { SectionHeading, Reveal, CornerOrnament, SunMotif } from '@/components/ornaments';

type Lang = 'en' | 'od';

export default function Invitation() {
  const [lang, setLang] = useState<Lang>('en');
  const od = lang === 'od';

  return (
    <section id="invitation" className="relative overflow-hidden py-24 sm:py-32">
      {/* subtle mandala backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10"
      >
        <div className="absolute inset-6 rounded-full border border-gold/[0.07]" />
        <div className="absolute inset-16 rounded-full border border-gold/[0.05]" />
      </div>

      <SectionHeading eyebrow="The Traditional Invitation" title="ନିମନ୍ତ୍ରଣ" titleOdia="Nimantran — Wedding Invitation" />

      <Reveal delay={0.1} className="relative mx-auto mt-12 max-w-2xl px-4 sm:px-6">
        <div className="relative rounded-sm bg-gradient-to-b from-[#fff8ec] to-[#f3e6cd] p-[3px] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          {/* gold frame */}
          <div className="relative overflow-hidden rounded-[2px] px-6 py-12 text-center sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute inset-2 border border-gold-deep/40" />
            <div className="pointer-events-none absolute inset-3 border border-gold-deep/20" />
            <CornerOrnament className="pointer-events-none absolute left-3 top-3 h-10 w-10 text-gold-deep/70" />
            <CornerOrnament className="pointer-events-none absolute right-3 top-3 h-10 w-10 rotate-90 text-gold-deep/70" />
            <CornerOrnament className="pointer-events-none absolute bottom-3 right-3 h-10 w-10 rotate-180 text-gold-deep/70" />
            <CornerOrnament className="pointer-events-none absolute bottom-3 left-3 h-10 w-10 -rotate-90 text-gold-deep/70" />

            <SunMotif className="mx-auto h-10 w-10 text-gold-deep" />

            <AnimatePresence mode="wait">
              <motion.div
                key={lang}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45 }}
              >
                <p className={`mt-6 text-2xl text-burgundy ${od ? 'font-odia' : 'font-serif'}`}>
                  {od ? '॥ ଜୟ ଜଗନ୍ନାଥ ॥' : '॥ ଜୟ ଜଗନ୍ନାଥ ॥'}
                </p>
                <p className={`mx-auto mt-6 max-w-md leading-relaxed text-maroon/85 ${od ? 'font-odia text-sm' : 'text-[15px] font-light'}`}>
                  {od ? wedding.invitationMessageOdia : wedding.invitationMessage}
                </p>

                <div className="mx-auto mt-8 h-px w-24 bg-gold-deep/50" />

                {/* families */}
                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold-deep">The Bride</p>
                    <p className="mt-2 font-script text-3xl text-burgundy">{wedding.bride.name}</p>
                    <p className={`mt-2 text-xs leading-relaxed text-maroon/70 ${od ? 'font-odia' : ''}`}>
                      {od ? 'କନ୍ୟାଙ୍କ ପିତା–ମାତା: ' : 'Daughter of '}
                      {wedding.bride.parents}
                    </p>
                    <p className="mt-1 text-[11px] italic text-maroon/50">{wedding.bride.grandparents}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold-deep">The Groom</p>
                    <p className="mt-2 font-script text-3xl text-burgundy">{wedding.groom.name}</p>
                    <p className={`mt-2 text-xs leading-relaxed text-maroon/70 ${od ? 'font-odia' : ''}`}>
                      {od ? 'ବରଙ୍କ ପିତା–ମାତା: ' : 'Son of '}
                      {wedding.groom.parents}
                    </p>
                    <p className="mt-1 text-[11px] italic text-maroon/50">{wedding.groom.grandparents}</p>
                  </div>
                </div>

                <div className="mt-10">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-deep">Wedding &amp; Muhurat</p>
                  <p className="mt-2 font-serif text-lg text-burgundy">{wedding.muhurat}</p>
                  <p className={`mt-1 text-sm text-maroon/70 ${od ? 'font-odia' : ''}`}>
                    {wedding.mainVenue.name}, {wedding.mainVenue.address}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* language toggle */}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setLang(od ? 'en' : 'od')}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-gold-light transition-colors hover:bg-gold/10"
          >
            <Languages size={15} />
            {od ? 'Read in English' : 'ଓଡ଼ିଆରେ ପଢ଼ନ୍ତୁ'}
          </button>
        </div>
      </Reveal>
    </section>
  );
}
