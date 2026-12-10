import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { music } from '@/lib/music';

export default function MusicToggle() {
  const [playing, setPlaying] = useState(music.playing);
  useEffect(() => {
    const unsub = music.subscribe(setPlaying);
    return () => {
      unsub();
    };
  }, []);

  return (
    <motion.button
      type="button"
      aria-label={playing ? 'Mute background music' : 'Play background music'}
      onClick={() => music.toggle()}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-maroon/80 backdrop-blur-md text-gold-light shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
    >
      {playing && (
        <motion.span
          className="absolute inset-0 rounded-full border border-gold/40"
          animate={{ scale: [1, 1.35], opacity: [0.7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
      {playing ? <Volume2 size={19} /> : <VolumeX size={19} />}
    </motion.button>
  );
}
