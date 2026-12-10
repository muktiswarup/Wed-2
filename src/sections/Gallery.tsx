import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { wedding } from '@/data/wedding';
import { SectionHeading, Reveal } from '@/components/ornaments';

export default function Gallery() {
  const images = wedding.gallery;
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const close = useCallback(() => setOpenIdx(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpenIdx((i) => (i === null ? null : (i + dir + images.length) % images.length)),
    [images.length]
  );

  // Keyboard + touch navigation in the lightbox
  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIdx, close, step]);

  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <SectionHeading eyebrow="Moments & Memories" title="Our Gallery" titleOdia="ସ୍ମୃତି" />

      <Reveal delay={0.1} className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {images.map((img, i) => (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setOpenIdx(i)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
              className={`group relative overflow-hidden rounded-xl border border-gold/20 ${
                i % 5 === 0 ? 'row-span-2 aspect-[3/4]' : 'aspect-[3/4]'
              }`}
              aria-label={`Open photo: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <Expand
                size={16}
                className="absolute right-3 top-3 text-gold-light opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </motion.button>
          ))}
        </div>
      </Reveal>

      {/* Lightbox */}
      <AnimatePresence>
        {openIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-maroon/95 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute right-4 top-4 z-10 rounded-full border border-gold/40 p-2.5 text-gold-light"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="absolute left-3 z-10 rounded-full border border-gold/40 p-2.5 text-gold-light sm:left-8"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              className="absolute right-3 z-10 rounded-full border border-gold/40 p-2.5 text-gold-light sm:right-8"
            >
              <ChevronRight size={20} />
            </button>

            <motion.div
              key={openIdx}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="relative max-h-[82vh] w-[88vw] max-w-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[openIdx].src}
                alt={images[openIdx].alt}
                className="max-h-[82vh] w-full rounded-lg object-contain shadow-2xl"
              />
              <p className="mt-3 text-center text-xs tracking-wide text-champagne/80">
                {images[openIdx].alt} · {openIdx + 1} / {images.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
