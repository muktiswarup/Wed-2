import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BadgeCheck, Heart, Loader2, Send } from 'lucide-react';
import { supabase, type RsvpRow } from '@/lib/supabaseClient';
import { SectionHeading, Reveal } from '@/components/ornaments';

type Status = 'idle' | 'saving' | 'done' | 'error';

interface Wish {
  guest_name: string;
  attending: boolean;
  message: string | null;
  created_at: string;
}

export default function Rsvp() {
  const [name, setName] = useState('');
  const [count, setCount] = useState(1);
  const [attending, setAttending] = useState(true);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [wishesError, setWishesError] = useState(false);

  const loadWishes = async () => {
    const { data, error } = await supabase
      .from('rsvps')
      .select('guest_name, attending, message, created_at')
      .order('created_at', { ascending: false })
      .limit(30);
    if (error) setWishesError(true);
    else setWishes(data as Wish[]);
  };

  useEffect(() => {
    loadWishes();
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setStatus('saving');
    setErrorMsg('');

    const row: RsvpRow = {
      guest_name: name.trim().slice(0, 80),
      guest_count: Math.max(1, Math.min(20, count)),
      attending,
      message: message.trim().slice(0, 500) || null,
    };

    const { error } = await supabase.from('rsvps').insert(row);
    if (error) {
      setErrorMsg(
        'Your RSVP could not be saved right now. Please try again in a moment, or let the family know directly on WhatsApp.'
      );
      setStatus('error');
      return;
    }
    setStatus('done');
    loadWishes();
  };

  const inputCls =
    'w-full rounded-xl border border-gold/30 bg-burgundy/50 px-4 py-3.5 text-sm text-ivory placeholder:text-ivory/40 outline-none transition-colors focus:border-gold/70 focus:bg-burgundy/70';

  return (
    <section id="rsvp" className="relative py-24 sm:py-32">
      <SectionHeading eyebrow="Kindly Respond" title="RSVP & Blessings" titleOdia="ଆପଣଙ୍କ ଉପସ୍ଥିତି" />

      <Reveal delay={0.1} className="mx-auto mt-12 max-w-lg px-6">
        <div className="rounded-2xl border border-gold/25 bg-burgundy/40 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-8">
          <AnimatePresence mode="wait">
            {status === 'done' ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center"
              >
                <BadgeCheck className="mx-auto h-12 w-12 text-gold" />
                <p className="mt-4 font-script text-3xl text-gradient-gold">
                  {attending ? 'We cannot wait to see you!' : 'You will be missed!'}
                </p>
                <p className="mt-3 text-sm text-ivory/75">
                  {attending
                    ? 'Your RSVP has been received with joy. See you at the celebrations.'
                    : 'Thank you for letting us know. Your blessings mean the world to us.'}
                </p>
                <button
                  type="button"
                  onClick={() => { setStatus('idle'); setMessage(''); }}
                  className="mt-6 text-xs uppercase tracking-[0.2em] text-gold/80 underline-offset-4 hover:underline"
                >
                  Add another response
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -16 }}
                onSubmit={submit}
                className="space-y-5"
              >
                <div>
                  <label htmlFor="rsvp-name" className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-gold-light">
                    Your Name
                  </label>
                  <input
                    id="rsvp-name"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className={inputCls}
                  />
                </div>

                <div>
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-gold-light">
                    Will you attend?
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { val: true, label: 'Joyfully yes' },
                      { val: false, label: 'Sadly no' },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setAttending(opt.val)}
                        className={`rounded-xl border px-4 py-3 text-sm transition-all ${
                          attending === opt.val
                            ? 'border-gold bg-gold/20 text-gold-bright'
                            : 'border-gold/25 text-ivory/70 hover:border-gold/50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {attending && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="overflow-hidden"
                  >
                    <label htmlFor="rsvp-count" className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-gold-light">
                      Number of Guests
                    </label>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        aria-label="Fewer guests"
                        onClick={() => setCount((c) => Math.max(1, c - 1))}
                        className="h-11 w-11 rounded-full border border-gold/40 text-lg text-gold-light active:bg-gold/10"
                      >
                        −
                      </button>
                      <span className="min-w-8 text-center font-serif text-xl text-ivory">{count}</span>
                      <button
                        type="button"
                        aria-label="More guests"
                        onClick={() => setCount((c) => Math.min(20, c + 1))}
                        className="h-11 w-11 rounded-full border border-gold/40 text-lg text-gold-light active:bg-gold/10"
                      >
                        +
                      </button>
                    </div>
                  </motion.div>
                )}

                <div>
                  <label htmlFor="rsvp-msg" className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-gold-light">
                    Wishes / Message <span className="normal-case text-ivory/40">(optional)</span>
                  </label>
                  <textarea
                    id="rsvp-msg"
                    maxLength={500}
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your blessings with the couple…"
                    className={`${inputCls} resize-none`}
                  />
                </div>

                {status === 'error' && (
                  <p className="rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs leading-relaxed text-red-200">
                    {errorMsg}
                  </p>
                )}

                <motion.button
                  type="submit"
                  disabled={status === 'saving'}
                  whileTap={{ scale: 0.97 }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-gold-bright to-gold px-6 py-4 text-sm font-medium uppercase tracking-[0.2em] text-maroon shadow-[0_10px_30px_rgba(198,161,91,0.3)] disabled:opacity-60"
                >
                  {status === 'saving' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send size={15} /> Send RSVP
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </Reveal>

      {/* Blessings wall */}
      <Reveal delay={0.15} className="mx-auto mt-14 max-w-3xl px-6">
        <h3 className="text-center font-script text-3xl text-gradient-gold">Blessings from loved ones</h3>
        {wishesError ? (
          <p className="mt-6 text-center text-xs text-ivory/50">
            Blessings could not be loaded right now.
          </p>
        ) : wishes.filter((w) => w.message).length === 0 ? (
          <p className="mt-6 text-center text-sm text-ivory/60">
            Be the first to leave a blessing for the couple.
          </p>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {wishes
              .filter((w) => w.message)
              .map((w, i) => (
                <motion.div
                  key={`${w.guest_name}-${w.created_at}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
                  className="rounded-xl border border-gold/20 bg-burgundy/30 p-5"
                >
                  <div className="flex items-center gap-2 text-gold">
                    <Heart size={12} fill="currentColor" />
                    <p className="font-serif text-base text-ivory">{w.guest_name}</p>
                  </div>
                  <p className="mt-2 text-sm font-light leading-relaxed text-ivory/80">{w.message}</p>
                </motion.div>
              ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}
