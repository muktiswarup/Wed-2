import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { wedding } from '@/data/wedding';
import { GoldButton } from '@/components/GoldButton';
import { SectionHeading, Reveal, LotusDivider } from '@/components/ornaments';

function addToGoogleCalendar() {
  const start = new Date(wedding.weddingDateISO);
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Wedding of ${wedding.bride.name} & ${wedding.groom.name}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: wedding.shareMessage,
    location: `${wedding.mainVenue.name}, ${wedding.mainVenue.address}`,
  });
  window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, '_blank');
}

export default function Closing() {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(wedding.shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // clipboard unavailable (older browsers) — silently ignore
    }
  };

  const whatsappShare = () =>
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${wedding.shareMessage} ${wedding.shareUrl}`)}`,
      '_blank'
    );

  return (
    <>
      {/* Share & useful actions */}
      <section className="relative py-20">
        <SectionHeading eyebrow="Spread The Joy" title="Share The Invitation" />
        <Reveal delay={0.1} className="mx-auto mt-10 flex max-w-xl flex-wrap items-center justify-center gap-4 px-6">
          <GoldButton onClick={whatsappShare} ariaLabel="Share on WhatsApp">
            <MessageCircle size={16} />
            WhatsApp
          </GoldButton>
          <GoldButton onClick={addToGoogleCalendar} variant="outline" ariaLabel="Add to Google Calendar">
            <CalendarPlus size={16} />
            Add to Calendar
          </GoldButton>
          <GoldButton onClick={copyLink} variant="outline" ariaLabel="Copy invitation link">
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied!' : 'Copy Link'}
          </GoldButton>
        </Reveal>

        {/* Family contacts */}
        <Reveal delay={0.15} className="mx-auto mt-12 max-w-xl px-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {wedding.whatsappContacts.map((c) => (
              <a
                key={c.phone}
                href={`https://wa.me/${c.phone}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-xl border border-gold/25 bg-burgundy/40 px-5 py-4 transition-colors hover:border-gold/50"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Phone size={16} />
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.25em] text-gold/80">{c.label}</span>
                  <span className="block text-sm text-ivory">{c.name}</span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Floating WhatsApp bubble */}
      <motion.a
        href={`https://wa.me/?text=${encodeURIComponent(`${wedding.shareMessage} ${wedding.shareUrl}`)}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share this invitation on WhatsApp"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, type: 'spring', stiffness: 200, damping: 15 }}
        className="fixed bottom-5 left-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_24px_rgba(37,211,102,0.4)]"
      >
        <MessageCircle size={20} />
      </motion.a>

      {/* Closing thank-you */}
      <section className="relative overflow-hidden py-28 text-center sm:py-36">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        <div className="px-6">
          <Reveal>
            <p className="font-script text-5xl text-gradient-gold sm:text-6xl">
              Thank You
            </p>
            <p className="mx-auto mt-6 max-w-md font-serif italic text-lg leading-relaxed text-champagne/85">
              Your presence is the greatest gift. We look forward to celebrating this beautiful
              journey with you and your family.
            </p>
            <LotusDivider className="mx-auto mt-8 w-52 text-gold" />
            <p className="mt-8 font-script text-3xl text-ivory/90">
              {wedding.bride.name} &amp; {wedding.groom.name}
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.4em] text-gold/70">
              {wedding.hashtag}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
