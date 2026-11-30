import type { Language } from '../data/translations';

interface LanguageToggleProps {
  lang: Language;
  onChange: (lang: Language) => void;
}

export function LanguageToggle({ lang, onChange }: LanguageToggleProps) {
  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="pointer-events-auto flex items-center bg-paperLight/92 backdrop-blur-md border border-gold/40 rounded-full p-1 shadow-sm"
    >
      <button
        type="button"
        onClick={() => onChange('ar')}
        className={`px-3 py-1 rounded-full text-xs font-medium font-sansAr transition-all ${
          lang === 'ar' ? 'bg-gold text-paperLight' : 'text-brown-soft hover:text-brown'
        }`}
      >
        العربية
      </button>
      <button
        type="button"
        onClick={() => onChange('en')}
        className={`px-3 py-1 rounded-full text-xs font-medium tracking-wider transition-all ${
          lang === 'en' ? 'bg-gold text-paperLight' : 'text-brown-soft hover:text-brown'
        }`}
      >
        EN
      </button>
    </div>
  );
}
