import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_CONFIG } from './config/weddingConfig';
import { TRANSLATIONS, type Language } from './data/translations';
import { FloatingPetals } from './components/FloatingPetals';
import { MusicPlayer } from './components/MusicPlayer';
import { LanguageToggle } from './components/LanguageToggle';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { QuranicVerseCard } from './components/QuranicVerseCard';
import { HeroInvitation } from './components/HeroInvitation';
import { CountdownSection } from './components/CountdownSection';
import { VenueSection } from './components/VenueSection';
import { ClosingShareSection } from './components/ClosingShareSection';

type ExperienceStage = 'envelope' | 'verse' | 'main';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('hh_wedding_lang_v2');
      return saved === 'ar' || saved === 'en' ? saved : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [stage, setStage] = useState<ExperienceStage>('envelope');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.65);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    try {
      localStorage.setItem('hh_wedding_lang_v2', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, t.dir]);

  useEffect(() => {
    const audio = new Audio(WEDDING_CONFIG.audioSrc);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) setIsMuted(false);
  };

  const handleContinueToMain = useCallback(() => {
    setStage('main');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleReplay = () => {
    if (audioRef.current && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
    setStage('envelope');
  };

  return (
    <div className="min-h-screen relative bg-ivory text-brown">
      <div className="paper-grain" aria-hidden="true" />
      <FloatingPetals />

      {/* Top Controls: Hidden during the Quranic verse stage so nothing distracts from the verse */}
      {stage !== 'verse' && (
        <header className="fixed top-0 inset-x-0 z-40 pointer-events-none px-4 py-3 sm:px-6 sm:py-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
            <div>
              {stage === 'main' && (
                <MusicPlayer
                  isPlaying={isPlaying}
                  isMuted={isMuted}
                  volume={volume}
                  onTogglePlay={togglePlay}
                  onToggleMute={() => setIsMuted((m) => !m)}
                  onVolumeChange={handleVolumeChange}
                  t={t}
                />
              )}
            </div>
            <LanguageToggle lang={lang} onChange={setLang} />
          </div>
        </header>
      )}

      <AnimatePresence mode="wait">
        {stage === 'envelope' && (
          <EnvelopeIntro key="envelope" t={t} onOpenComplete={() => setStage('verse')} />
        )}

        {stage === 'verse' && (
          <QuranicVerseCard key="verse" t={t} onContinue={handleContinueToMain} />
        )}

        {stage === 'main' && (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9 }}
            className="relative z-10 pb-20"
          >
            <HeroInvitation t={t} />
            <CountdownSection t={t} />
            <VenueSection t={t} />
            <ClosingShareSection t={t} onReplayOpening={handleReplay} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
