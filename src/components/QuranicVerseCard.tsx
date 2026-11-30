import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { TranslationContent } from '../data/translations';

interface QuranicVerseCardProps {
  t: TranslationContent;
  onContinue: () => void;
}

export function QuranicVerseCard({ t, onContinue }: QuranicVerseCardProps) {
  useEffect(() => {
    const timer = window.setTimeout(onContinue, 5700);
    return () => window.clearTimeout(timer);
  }, [onContinue]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 1.0 } }}
      exit={{ opacity: 0, transition: { duration: 0.9 } }}
      className="fixed inset-0 z-30 flex items-center justify-center px-4 py-10 bg-ivory overflow-hidden"
    >
      <motion.img
        src={WEDDING_CONFIG.floralCornerSrc}
        alt=""
        aria-hidden="true"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
        className="floral-blend fixed top-0 left-0 w-40 sm:w-60 md:w-72 opacity-85"
      />
      <motion.img
        src={WEDDING_CONFIG.floralCornerSrc}
        alt=""
        aria-hidden="true"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 11.5, repeat: Infinity, ease: 'easeInOut' }}
        className="floral-blend fixed bottom-0 right-0 w-40 sm:w-60 md:w-72 opacity-85 rotate-180"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl stationery-card rounded-2xl px-6 py-12 sm:px-14 sm:py-16 text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-7" aria-hidden="true">
          <span className="w-12 h-px bg-gold/60" />
          <span className="text-gold text-sm">✦</span>
          <span className="w-12 h-px bg-gold/60" />
        </div>

        {/* Exact Quranic Verse — preserved character-for-character in RTL across both language modes */}
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-2xl sm:text-3xl md:text-[34px] text-brown leading-[2.15] sm:leading-[2.25] font-normal px-1 sm:px-4"
        >
          {WEDDING_CONFIG.quranVerse}
        </p>

        <p dir="rtl" lang="ar" className="font-arabic text-base sm:text-lg text-gold-dark mt-6 mb-8">
          {WEDDING_CONFIG.quranSurah}
        </p>

        <div className="flex justify-center mb-7">
          <img
            src={WEDDING_CONFIG.floralGarlandSrc}
            alt=""
            aria-hidden="true"
            className="floral-blend w-48 sm:w-60 h-auto opacity-85"
          />
        </div>

        <div className="max-w-[160px] mx-auto h-[2px] bg-blush/50 rounded-full overflow-hidden mb-5">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 5.5, ease: 'linear' }}
            className="h-full bg-gold"
          />
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="text-xs sm:text-sm text-gold-dark hover:text-brown tracking-widest transition-colors"
        >
          {t.verseContinue}
        </button>
      </motion.div>
    </motion.section>
  );
}
