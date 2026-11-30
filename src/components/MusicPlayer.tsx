import { motion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface MusicPlayerProps {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onVolumeChange: (value: number) => void;
  t: TranslationContent;
}

export function MusicPlayer({
  isPlaying,
  isMuted,
  volume,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
  t,
}: MusicPlayerProps) {
  const activeBars = isPlaying && !isMuted && volume > 0;

  return (
    <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5 bg-paperLight/92 backdrop-blur-md border border-gold/40 rounded-full px-3 py-1.5 shadow-sm">
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-brown hover:text-gold-dark transition-colors"
      >
        <span
          className={`inline-flex items-center justify-center w-6 h-6 rounded-full transition-colors ${
            isPlaying ? 'bg-gold text-paperLight' : 'bg-cream text-gold-dark'
          }`}
        >
          {isPlaying ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current ms-0.5" />}
        </span>

        <span className="flex items-end gap-[2.5px] h-4 w-3.5 justify-center" aria-hidden="true">
          {[0, 0.2, 0.35].map((delay, idx) => (
            <motion.span
              key={idx}
              className="w-[2.5px] rounded-full bg-gold-dark"
              animate={activeBars ? { height: [5, 15, 6] } : { height: idx === 1 ? 8 : 5 }}
              transition={
                activeBars
                  ? { duration: 0.8 + idx * 0.15, repeat: Infinity, delay, ease: 'easeInOut' }
                  : { duration: 0.25 }
              }
            />
          ))}
        </span>

        <span className="hidden sm:inline tracking-wide">
          {isPlaying ? t.musicPlaying : t.musicPaused}
        </span>
      </button>

      <div className="h-3.5 w-px bg-gold/30" />

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="text-brown-soft hover:text-gold-dark transition-colors"
        >
          {isMuted || volume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(volume * 100)}
          onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
          aria-label="Music volume"
          className="gold-slider w-14 sm:w-20"
        />
      </div>
    </div>
  );
}
