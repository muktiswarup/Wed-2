import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { wedding } from '@/data/wedding';
import { GoldButton } from '@/components/GoldButton';
import { SectionHeading, Reveal } from '@/components/ornaments';

export default function Venue() {
  const v = wedding.mainVenue;
  return (
    <section id="venue" className="relative py-24 sm:py-32">
      <SectionHeading eyebrow="Where We Celebrate" title="The Venue" titleOdia="ଆମର ଆମନ୍ତ୍ରଣ ସ୍ଥଳୀ" />

      <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl px-6">
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-2xl border border-gold/25 bg-burgundy/40 shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
        >
          <div className="relative h-56 sm:h-72">
            <img src={wedding.venueImage} alt={v.name} loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon via-maroon/20 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <h3 className="font-serif text-2xl text-ivory sm:text-3xl">{v.name}</h3>
              <p className="mt-1 flex items-center gap-2 text-sm text-champagne/90">
                <MapPin size={14} className="shrink-0 text-gold" /> {v.address}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-5 px-6 py-8 text-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-gold/80">Date &amp; Time</p>
              <p className="mt-2 font-serif text-lg text-ivory">{v.dateLabel} · {v.timeLabel}</p>
              <p className="mt-1 font-odia text-xs text-champagne/70">{wedding.muhuratOdia}</p>
            </div>
            <GoldButton href={v.mapsUrl} ariaLabel="Get directions to the venue">
              <Navigation size={15} />
              Get Directions
            </GoldButton>
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}
