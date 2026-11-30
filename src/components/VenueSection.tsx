import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { TranslationContent } from '../data/translations';

interface VenueSectionProps {
  t: TranslationContent;
}

export function VenueSection({ t }: VenueSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="py-12 px-4 sm:px-6"
    >
      <div className="max-w-3xl mx-auto stationery-card rounded-2xl px-6 py-12 sm:px-14 sm:py-14 text-center relative overflow-hidden">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cream border border-gold/40 text-gold-dark mb-5">
          <MapPin className="w-6 h-6 stroke-[1.6]" />
        </div>

        <p className="text-xs uppercase tracking-[0.26em] text-gold-dark mb-2">{t.venueEyebrow}</p>
        <h2 className="font-serifEn text-3xl sm:text-4xl text-brown tracking-wide mb-6">
          {WEDDING_CONFIG.venueName}
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 mb-9 text-brown-soft">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-gold shrink-0" />
            <span className="font-display text-lg sm:text-xl">{t.venueDate}</span>
          </div>
          <span className="hidden sm:inline text-gold/60">|</span>
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-gold shrink-0" />
            <span className="font-display text-lg sm:text-xl">{t.venueTime}</span>
          </div>
        </div>

        <a
          href={WEDDING_CONFIG.venueLocationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-luxury inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm tracking-wider font-medium"
        >
          <Navigation className="w-4 h-4" />
          <span>{t.openLocation}</span>
        </a>
      </div>
    </motion.section>
  );
}
