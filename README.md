# Hossam & Haidy — Luxury Interactive Digital Wedding Invitation

A handcrafted luxury romantic floral digital wedding invitation built with **React, TypeScript, Tailwind CSS, and Framer Motion**, featuring:

1. **Full-Screen Ivory Envelope** with a champagne-gold **H & H** wax seal and realistic 3D flap & card opening animation.
2. **Dedicated Quranic Verse Card** (Surah Ar-Rum 30:21) revealed respectfully before the couple's names, free of distractions or autoplaying music.
3. **Main Wedding Invitation** with bilingual **Arabic (RTL)** and **English (LTR)** instant switching, family names, **December 23, 2026 at 8:00 PM (Egypt time)** live countdown, optional original royalty-free romantic instrumental music, **Rozy Hall** location link, romantic closing card, and **WhatsApp** sharing.

---

## Deploy to GitHub Pages (3 Minutes)

1. Create a public repository on GitHub (for example, `hossam-haidy-wedding`).
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Hossam & Haidy luxury wedding invitation"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO_NAME>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Wait ~1 minute for the **Deploy Wedding Invitation to GitHub Pages** workflow in the **Actions** tab to complete.
5. Your live public invitation URL will be:
   `https://<YOUR_USERNAME>.github.io/<YOUR_REPO_NAME>/`

---

## How to Update Details Later

- **Date, Time, Location URL, or Quranic Verse**: Edit `src/config/weddingConfig.ts`.
- **Arabic / English Text & Family Names**: Edit `src/data/translations.ts`.
- **Background Music**: Replace `public/audio/hossam-haidy-orchestral-romance.mp3` with any licensed `.mp3` soundtrack of the same filename (the included soundtrack is an original royalty-free 2:14 original Egyptian romantic orchestral piano & strings composition (no vocals, no percussion, seamless loop)).
- **Floral Artwork**: Replace `public/images/floral-corner.jpg` or `public/images/floral-garland.jpg`.
