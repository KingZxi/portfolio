import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Defaults are for GitHub Pages. Set SITE_URL and BASE_PATH to host it somewhere else.
  site: process.env.SITE_URL ?? 'https://kingzxi.github.io',
  base: process.env.BASE_PATH ?? '/portfolio',
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
