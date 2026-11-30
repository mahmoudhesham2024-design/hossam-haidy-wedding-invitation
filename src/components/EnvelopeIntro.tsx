import { useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { TranslationContent } from '../data/translations';

interface EnvelopeIntroProps {
  t: TranslationContent;
  onOpenComplete: () => void;
}

export function EnvelopeIntro({ t, onOpenComplete }: EnvelopeIntroProps) {
  const [stage, setStage] = useState<'closed' | 'sealBroken' | 'flapOpen' | 'cardEmerging'>('closed');

  const handleOpen = () => {
    if (stage !== 'closed') return;
    setStage('sealBroken');
    window.setTimeout(() => setStage('flapOpen'), 320);
    window.setTimeout(() => setStage('cardEmerging'), 860);
    window.setTimeout(() => onOpenComplete(), 1820);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-30 flex flex-col items-center justify-center px-4 py-16 bg-ivory overflow-hidden"
    >
      <motion.img
        src={WEDDING_CONFIG.floralCornerSrc}
        alt=""
        aria-hidden="true"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
        className="floral-blend fixed top-0 left-0 w-44 sm:w-64 md:w-80 opacity-90"
      />
      <motion.img
        src={WEDDING_CONFIG.floralCornerSrc}
        alt=""
        aria-hidden="true"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 11.5, repeat: Infinity, ease: 'easeInOut' }}
        className="floral-blend fixed bottom-0 right-0 w-44 sm:w-64 md:w-80 opacity-90 rotate-180"
      />

      <div className="relative z-10 w-full max-w-lg text-center">
        <p className="text-xs uppercase tracking-[0.26em] text-gold-dark mb-2">{t.envEyebrow}</p>
        <h1 className="font-couple text-3xl sm:text-4xl text-brown mb-8">{t.envTitle}</h1>

        <div className="mb-9" style={{ perspective: '1400px' }}>
          <motion.div
            role="button"
            tabIndex={0}
            aria-label="Open your wedding invitation"
            onClick={handleOpen}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpen();
              }
            }}
            whileHover={stage === 'closed' ? { y: -4 } : undefined}
            animate={stage !== 'closed' ? { y: 16 } : { y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto cursor-pointer select-none"
            style={{ width: 'min(90vw, 476px)', height: 'min(62vw, 322px)' }}
          >
            <div
              className="absolute inset-0 rounded-md overflow-hidden"
              style={{
                background: 'linear-gradient(155deg, #F8F3EA 0%, #EDE3D3 100%)',
                boxShadow:
                  '0 30px 68px -20px rgba(85, 68, 61, 0.28), 0 6px 20px -6px rgba(157, 126, 74, 0.2), inset 0 0 0 1px rgba(197, 164, 109, 0.36)',
              }}
            >
              <div className="absolute inset-2.5 border border-gold/40 rounded-sm bg-gradient-to-b from-paperLight to-cream" />
            </div>

            <motion.div
              animate={stage === 'cardEmerging' ? { y: '-58%' } : { y: '0%' }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-[6%] right-[6%] bottom-[8%] h-[82%] bg-paperLight border border-gold/50 rounded shadow-lg z-[3] flex flex-col items-center justify-center p-4 text-center"
            >
              <div className="absolute inset-2 border border-gold/28 pointer-events-none" />
              <span className="font-serifEn text-lg tracking-[0.22em] text-gold mb-1">
                {WEDDING_CONFIG.monogram}
              </span>
              <div className="w-10 h-px bg-gold/60 my-1.5" />
              <div className="font-arabic text-base sm:text-lg text-brown" dir="rtl">
                بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيم
              </div>
              <div className="text-[11px] text-brown-soft tracking-widest mt-1.5">
                {WEDDING_CONFIG.dateStamp}
              </div>
            </motion.div>

            <div className="absolute inset-0 z-[4] pointer-events-none rounded-md overflow-hidden">
              <svg viewBox="0 0 480 324" preserveAspectRatio="none" className="w-full h-full block" aria-hidden="true">
                <defs>
                  <linearGradient id="envLeftGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F6EFE4" />
                    <stop offset="100%" stopColor="#EBE0CE" />
                  </linearGradient>
                  <linearGradient id="envRightGrad" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F5EDE1" />
                    <stop offset="100%" stopColor="#E9DDC9" />
                  </linearGradient>
                  <linearGradient id="envBottomGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#FAF5EC" />
                    <stop offset="100%" stopColor="#EDE2D0" />
                  </linearGradient>
                </defs>
                <polygon points="0,0 245,168 0,324" fill="url(#envLeftGrad)" stroke="#D6BE96" strokeWidth="0.8" />
                <polygon points="480,0 235,168 480,324" fill="url(#envRightGrad)" stroke="#D6BE96" strokeWidth="0.8" />
                <polygon points="0,324 240,148 480,324" fill="url(#envBottomGrad)" stroke="#CFAF7E" strokeWidth="0.9" />
              </svg>
            </div>

            <motion.div
              animate={stage === 'flapOpen' || stage === 'cardEmerging' ? { rotateX: -176 } : { rotateX: 0 }}
              transition={{ duration: 0.9, ease: [0.35, 0.05, 0.25, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: stage === 'flapOpen' || stage === 'cardEmerging' ? 2 : 6,
                filter: 'drop-shadow(0 6px 10px rgba(85, 68, 61, 0.14))',
              }}
              className="absolute top-0 left-0 w-full h-[58%]"
            >
              <svg viewBox="0 0 480 188" preserveAspectRatio="none" className="w-full h-full" aria-hidden="true">
                <defs>
                  <linearGradient id="flapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#FCF9F4" />
                    <stop offset="100%" stopColor="#EFE4D2" />
                  </linearGradient>
                </defs>
                <path d="M0,0 L480,0 L254,174 Q240,185 226,174 Z" fill="url(#flapGrad)" stroke="#CFAF7E" strokeWidth="1" />
                <path d="M16,6 L464,6 L248,164 Q240,170 232,164 Z" fill="none" stroke="rgba(197,164,109,0.38)" strokeWidth="0.9" />
              </svg>
            </motion.div>

            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpen();
              }}
              aria-label="Open your invitation"
              whileHover={stage === 'closed' ? { scale: 1.07 } : undefined}
              whileTap={stage === 'closed' ? { scale: 0.96 } : undefined}
              animate={
                stage === 'closed'
                  ? { opacity: 1, scale: 1, y: '-50%' }
                  : { opacity: 0, scale: 1.16, y: '-62%' }
              }
              transition={{ duration: 0.45 }}
              style={{ x: '-50%' }}
              className="absolute top-[48%] left-1/2 z-10 w-[84px] h-[84px] bg-transparent border-0 p-0 cursor-pointer drop-shadow-[0_6px_16px_rgba(157,126,74,0.45)]"
            >
              <svg viewBox="0 0 110 110" className="w-full h-full">
                <defs>
                  <radialGradient id="waxOuter" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#EBD3A5" />
                    <stop offset="45%" stopColor="#C5A46D" />
                    <stop offset="85%" stopColor="#9B7A43" />
                    <stop offset="100%" stopColor="#7B5E2E" />
                  </radialGradient>
                  <radialGradient id="waxInner" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#E1C48D" />
                    <stop offset="65%" stopColor="#B89355" />
                    <stop offset="100%" stopColor="#8B6A34" />
                  </radialGradient>
                </defs>
                <path
                  d="M55,5 C67,4 78,10 86,18 C95,25 103,35 104,48 C106,61 101,75 93,85 C85,95 72,102 58,104 C44,106 31,100 21,91 C11,83 5,70 6,56 C5,42 12,28 22,19 C32,10 43,6 55,5 Z"
                  fill="url(#waxOuter)"
                />
                <circle cx="55" cy="55" r="36" fill="url(#waxInner)" stroke="#F1DEC0" strokeOpacity="0.55" strokeWidth="1.5" />
                <circle cx="55" cy="55" r="31.5" fill="none" stroke="#755727" strokeOpacity="0.4" strokeWidth="1" />
                <text
                  x="55"
                  y="61"
                  textAnchor="middle"
                  fill="#FCF9F4"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontSize="21"
                  fontWeight="600"
                  letterSpacing="1.5"
                >
                  {WEDDING_CONFIG.monogram}
                </text>
              </svg>
            </motion.button>
          </motion.div>
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className="inline-flex flex-col items-center gap-1 text-brown hover:text-gold-dark transition-colors"
        >
          <span className="font-display text-lg sm:text-xl tracking-wide">{t.envHintPrimary}</span>
          <span className="text-[11px] uppercase tracking-[0.26em] text-gold-dark">{t.envHintSecondary}</span>
        </button>
      </div>
    </motion.section>
  );
}
