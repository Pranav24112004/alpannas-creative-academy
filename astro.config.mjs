import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  site: 'https://Pranav24112004.github.io',
  base: '/alpannas-creative-academy',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
