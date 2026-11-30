import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link2, Share2 } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { TranslationContent } from '../data/translations';

interface ClosingShareSectionProps {
  t: TranslationContent;
  onReplayOpening: () => void;
}

export function ClosingShareSection({ t, onReplayOpening }: ClosingShareSectionProps) {
  const [toast, setToast] = useState<string | null>(null);

  const handleWhatsAppShare = () => {
    const publicUrl = window.location.href;
    const message = `${t.whatsappMessage}
${publicUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setToast(t.copiedToast);
    window.setTimeout(() => setToast(null), 2600);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85 }}
      className="pt-10 pb-6 px-4 sm:px-6 text-center"
    >
      <div className="max-w-3xl mx-auto stationery-card rounded-2xl px-6 py-12 sm:px-14 sm:py-14 relative overflow-hidden">
        <div className="flex justify-center mb-6">
          <img
            src={WEDDING_CONFIG.floralGarlandSrc}
            alt=""
            aria-hidden="true"
            className="floral-blend w-56 sm:w-72 h-auto opacity-90"
          />
        </div>

        <p className="font-display italic text-xl sm:text-2xl text-brown max-w-xl mx-auto leading-relaxed mb-6">
          {t.closingMessage}
        </p>

        <p className="font-serifEn text-2xl sm:text-3xl text-gold-dark tracking-widest mb-2">
          Hossam &amp; Haidy
        </p>
        <p className="text-xs tracking-[0.3em] text-botanical mb-8">{WEDDING_CONFIG.dateStamp}</p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="btn-luxury inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full text-xs sm:text-sm tracking-wider font-medium"
          >
            <Share2 className="w-4 h-4" />
            <span>{t.whatsappBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="bg-paperLight/90 border border-gold/55 text-brown hover:border-gold-dark hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm tracking-wider font-medium"
          >
            <Link2 className="w-4 h-4" />
            <span>{t.copyBtn}</span>
          </button>
        </div>

        <footer className="pt-5 border-t border-gold/25">
          <button
            type="button"
            onClick={onReplayOpening}
            className="text-xs text-brown-soft hover:text-gold-dark underline underline-offset-4 transition-colors"
          >
            {t.replayBtn}
          </button>
        </footer>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-brown text-paperLight text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
