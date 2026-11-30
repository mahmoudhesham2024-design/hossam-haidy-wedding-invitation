import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { TranslationContent } from '../data/translations';

interface CountdownSectionProps {
  t: TranslationContent;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(WEDDING_CONFIG.eventDateISO).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isComplete: false,
  };
}

export function CountdownSection({ t }: CountdownSectionProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { key: 'days', value: String(timeLeft.days).padStart(2, '0'), label: t.cdDays, accent: false },
    { key: 'hours', value: String(timeLeft.hours).padStart(2, '0'), label: t.cdHours, accent: false },
    { key: 'minutes', value: String(timeLeft.minutes).padStart(2, '0'), label: t.cdMinutes, accent: false },
    { key: 'seconds', value: String(timeLeft.seconds).padStart(2, '0'), label: t.cdSeconds, accent: true },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="py-12 px-4 sm:px-6"
    >
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.26em] text-gold-dark mb-2">{t.cdEyebrow}</p>
        <h2 className="font-display text-3xl sm:text-4xl text-brown mb-8">{t.cdTitle}</h2>

        {timeLeft.isComplete ? (
          <p className="font-display text-2xl sm:text-3xl text-gold-dark py-6">{t.cdCelebration}</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto">
            {units.map((u) => (
              <div key={u.key} className="stationery-card rounded-xl py-6 px-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={u.value}
                    initial={{ y: -4, opacity: 0.65 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 4, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`font-serifEn text-4xl sm:text-5xl font-medium tabular-nums ${
                      u.accent ? 'text-dustyRose' : 'text-brown'
                    }`}
                  >
                    {u.value}
                  </motion.div>
                </AnimatePresence>
                <div className="text-xs uppercase tracking-[0.2em] text-gold-dark mt-2">
                  {u.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}
