export type Language = 'ar' | 'en';

export interface TranslationContent {
  dir: 'rtl' | 'ltr';
  envEyebrow: string;
  envTitle: string;
  envHintPrimary: string;
  envHintSecondary: string;
  verseContinue: string;
  musicPlaying: string;
  musicPaused: string;
  bismillah: string;
  announcement: string;
  groomName: string;
  brideName: string;
  coupleSubtitle: string;
  groomRole: string;
  groomCardName: string;
  groomRel: string;
  groomFather: string;
  brideRole: string;
  brideCardName: string;
  brideRel: string;
  brideFather: string;
  heroDate: string;
  heroTime: string;
  cdEyebrow: string;
  cdTitle: string;
  cdDays: string;
  cdHours: string;
  cdMinutes: string;
  cdSeconds: string;
  cdCelebration: string;
  venueEyebrow: string;
  venueDate: string;
  venueTime: string;
  openLocation: string;
  closingMessage: string;
  whatsappBtn: string;
  copyBtn: string;
  copiedToast: string;
  replayBtn: string;
  whatsappMessage: string;
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  ar: {
    dir: 'rtl',
    envEyebrow: 'دعوة زفاف',
    envTitle: 'حسام & هايدي',
    envHintPrimary: 'افتح دعوتك',
    envHintSecondary: 'Open Your Invitation',
    verseContinue: 'الدخول إلى الدعوة',
    musicPlaying: 'تعمل الآن',
    musicPaused: 'الموسيقى',
    bismillah: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيم',
    announcement: 'بكل الحب والفرحة، يسعدنا دعوتكم لمشاركتنا أجمل لحظات العمر وبدء حكاية جديدة.',
    groomName: 'حسام',
    brideName: 'هايدي',
    coupleSubtitle: 'Hossam & Haidy',
    groomRole: 'العريس',
    groomCardName: 'حسام',
    groomRel: 'نجل',
    groomFather: 'عادل محمد مصطفى',
    brideRole: 'العروسة',
    brideCardName: 'هايدي',
    brideRel: 'كريمة',
    brideFather: 'صلاح الدين علي',
    heroDate: '23 ديسمبر 2026',
    heroTime: 'الساعة الثامنة مساءً',
    cdEyebrow: 'ننتظر اللحظة بشوق',
    cdTitle: 'العد التنازلي ليوم الفرح',
    cdDays: 'يوم',
    cdHours: 'ساعة',
    cdMinutes: 'دقيقة',
    cdSeconds: 'ثانية',
    cdCelebration: 'بدأت حكايتنا الجميلة',
    venueEyebrow: 'مكان الحفل',
    venueDate: '23 ديسمبر 2026',
    venueTime: 'الساعة الثامنة مساءً',
    openLocation: 'اكتشف موقع القاعة',
    closingMessage: 'وجودكم يكتمل به فرحنا، ونتمنى أن تشاركونا أجمل لحظاتنا.',
    whatsappBtn: 'شارك الدعوة عبر واتساب',
    copyBtn: 'نسخ الرابط',
    copiedToast: 'تم نسخ رابط الدعوة بنجاح!',
    replayBtn: 'إعادة فتح الدعوة',
    whatsappMessage: 'يسعدنا مشاركتكم فرحتنا ❤️ شاهدوا دعوتنا لحفل زفاف حسام وهايدي.',
  },
  en: {
    dir: 'ltr',
    envEyebrow: 'Wedding Invitation',
    envTitle: 'Hossam & Haidy',
    envHintPrimary: 'Open Your Invitation',
    envHintSecondary: 'افتح دعوتك',
    verseContinue: 'Continue to Invitation',
    musicPlaying: 'Playing',
    musicPaused: 'Music',
    bismillah: 'Together with their families',
    announcement:
      'With all our love and joy, we warmly invite you to share in the happiest moments of our lives and the beginning of our new story.',
    groomName: 'Hossam',
    brideName: 'Haidy',
    coupleSubtitle: 'حسام & هايدي',
    groomRole: 'The Groom',
    groomCardName: 'Hossam',
    groomRel: 'Son of',
    groomFather: 'Adel Mohamed Mostafa',
    brideRole: 'The Bride',
    brideCardName: 'Haidy',
    brideRel: 'Daughter of',
    brideFather: 'Salah El-Din Ali',
    heroDate: 'December 23, 2026',
    heroTime: '8:00 PM',
    cdEyebrow: 'Counting Every Moment',
    cdTitle: 'Until Our Celebration',
    cdDays: 'Days',
    cdHours: 'Hours',
    cdMinutes: 'Minutes',
    cdSeconds: 'Seconds',
    cdCelebration: 'Our beautiful story has begun',
    venueEyebrow: 'Wedding Venue',
    venueDate: '23 December 2026',
    venueTime: '8:00 PM',
    openLocation: 'View Location',
    closingMessage: 'Your presence will make our celebration even more special.',
    whatsappBtn: 'Share via WhatsApp',
    copyBtn: 'Copy Link',
    copiedToast: 'Invitation link copied!',
    replayBtn: 'Replay Opening',
    whatsappMessage:
      'We’re excited to share our wedding invitation with you. Join us in celebrating Hossam & Haidy!',
  },
};
