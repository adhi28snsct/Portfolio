// vite.config.js (or .ts)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// 👈 1. Import the new Tailwind Vite plugin
import tailwindcss from '@tailwindcss/vite'; 

export default defineConfig({
  plugins: [
    react(), 
    // 👈 2. Add the Tailwind plugin here
    tailwindcss(), 
  ],
  // For v4, you often do NOT need a separate postcss config.
  // If you have a separate postcss.config.js/cjs, you can usually delete it.
});