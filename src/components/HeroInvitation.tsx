import { motion } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { TranslationContent } from '../data/translations';

interface HeroInvitationProps {
  t: TranslationContent;
}

export function HeroInvitation({ t }: HeroInvitationProps) {
  return (
    <div className="relative overflow-hidden">
      <motion.img
        src={WEDDING_CONFIG.floralCornerSrc}
        alt=""
        aria-hidden="true"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
        className="floral-blend absolute -top-2 -left-4 w-44 sm:w-72 md:w-96 opacity-90"
      />
      <motion.img
        src={WEDDING_CONFIG.floralCornerSrc}
        alt=""
        aria-hidden="true"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 11.5, repeat: Infinity, ease: 'easeInOut' }}
        className="floral-blend absolute -top-2 -right-4 w-44 sm:w-72 md:w-96 opacity-90 -scale-x-100"
      />

      <section className="relative pt-24 sm:pt-28 pb-10 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto stationery-card rounded-2xl px-6 py-12 sm:px-14 sm:py-16 text-center relative"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-gold/50 bg-ivory/80 mb-6">
            <span className="font-serifEn text-xl font-medium tracking-widest text-gold-dark">H&amp;H</span>
          </div>

          <p className="font-display text-lg sm:text-xl text-gold-dark mb-3">{t.bismillah}</p>

          <p className="font-display text-lg sm:text-xl text-brown-soft max-w-xl mx-auto leading-relaxed mb-8">
            {t.announcement}
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="my-5 sm:my-7"
          >
            <h1 className="font-couple text-5xl sm:text-7xl text-brown leading-tight">
              <span>{t.groomName}</span>
              <span className="font-scriptEn text-gold text-4xl sm:text-6xl mx-3">&amp;</span>
              <span>{t.brideName}</span>
            </h1>
            <p className="font-serifEn text-lg sm:text-xl tracking-[0.22em] text-gold-dark mt-2">
              {t.coupleSubtitle}
            </p>
          </motion.div>

          <div className="my-6 flex justify-center">
            <img
              src={WEDDING_CONFIG.floralGarlandSrc}
              alt=""
              aria-hidden="true"
              className="floral-blend w-60 sm:w-80 h-auto opacity-95"
            />
          </div>

          <div className="mt-6 mb-9 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-xl mx-auto py-6 border-y border-gold/30">
            <div className="px-3">
              <p className="text-xs uppercase tracking-[0.22em] text-botanical mb-1">{t.groomRole}</p>
              <p className="font-display text-2xl text-brown font-semibold">{t.groomCardName}</p>
              <p className="text-xs text-gold-dark my-1">{t.groomRel}</p>
              <p className="font-display text-lg sm:text-xl text-brown">{t.groomFather}</p>
            </div>
            <div className="px-3 sm:border-s sm:border-gold/30 pt-4 sm:pt-0 border-t sm:border-t-0 border-gold/20">
              <p className="text-xs uppercase tracking-[0.22em] text-dustyRose mb-1">{t.brideRole}</p>
              <p className="font-display text-2xl text-brown font-semibold">{t.brideCardName}</p>
              <p className="text-xs text-gold-dark my-1">{t.brideRel}</p>
              <p className="font-display text-lg sm:text-xl text-brown">{t.brideFather}</p>
            </div>
          </div>

          <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 py-2 px-4">
            <span className="font-display text-lg sm:text-xl text-brown font-medium">{t.heroDate}</span>
            <span className="text-gold" aria-hidden="true">✦</span>
            <span className="font-display text-lg sm:text-xl text-gold-dark">{t.heroTime}</span>
            <span className="text-gold" aria-hidden="true">✦</span>
            <span className="font-serifEn text-lg sm:text-xl tracking-wider text-brown">
              {WEDDING_CONFIG.venueName}
            </span>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
