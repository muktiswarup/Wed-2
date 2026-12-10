import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin, Navigation } from 'lucide-react';
import { wedding, type WeddingEvent } from '@/data/wedding';
import { SectionHeading, Reveal } from '@/components/ornaments';

function EventCard({ event, index }: { event: WeddingEvent; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-b from-burgundy/70 to-maroon shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
    >
      <div className="relative h-52 overflow-hidden sm:h-60">
        <img
          src={event.image}
          alt={event.title}
          loading={index < 2 ? 'eager' : 'lazy'}
          className="h-full w-full object-cover transition-transform duration-700 will-change-transform hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy via-burgundy/30 to-transparent" />
        <div className="absolute bottom-3 left-5 right-5">
          <p className="text-[10px] uppercase tracking-[0.35em] text-gold-light">{event.subtitle}</p>
          <h3 className="font-serif text-3xl text-ivory">
            {event.title} <span className="font-odia text-lg text-champagne/80">{event.titleOdia}</span>
          </h3>
        </div>
      </div>

      <div className="space-y-3 px-5 py-6 sm:px-6">
        <p className="text-sm font-light leading-relaxed text-ivory/85">{event.description}</p>

        <div className="space-y-2 pt-2 text-sm text-champagne/90">
          <p className="flex items-center gap-3">
            <CalendarDays size={16} className="shrink-0 text-gold" />
            {event.dateLabel}
          </p>
          <p className="flex items-center gap-3">
            <Clock size={16} className="shrink-0 text-gold" />
            {event.time}
          </p>
          <p className="flex items-start gap-3">
            <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
            <span>
              {event.venueName}
              <span className="block text-xs text-ivory/60">{event.address}</span>
            </span>
          </p>
        </div>

        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-2 rounded-full border border-gold/50 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-gold-light transition-colors hover:bg-gold/10"
        >
          <Navigation size={13} />
          Get Directions
        </a>
      </div>
    </motion.article>
  );
}

export default function Events() {
  return (
    <section id="events" className="relative py-24 sm:py-32">
      <SectionHeading eyebrow="Wedding Ceremonies" title="Events & Rituals" titleOdia="ଆଚାର ଓ ଉତ୍ସବ" />

      <Reveal delay={0.1} className="mt-4 px-6 text-center">
        <p className="mx-auto max-w-md text-sm font-light text-ivory/70">
          Each ritual carries a meaning of its own. Join us as we celebrate them all.
        </p>
      </Reveal>

      <div className="mt-12 flex flex-col items-center gap-10 px-6">
        {wedding.events.map((event, i) => (
          <EventCard key={event.id} event={event} index={i} />
        ))}
      </div>
    </section>
  );
}
