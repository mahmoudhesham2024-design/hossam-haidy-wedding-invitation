import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base './' ensures images, fonts, and audio load cleanly on any GitHub Pages URL.
export default defineConfig({
  base: './',
  plugins: [react()],
});
