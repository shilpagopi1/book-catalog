// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages deployment settings:
  // 1. Replace `<username>` with your GitHub username (or custom domain).
  // 2. Replace `<repo-name>` with your repository name (use `'/'` for a
  //    `<username>.github.io` root site or custom domain).
  // You can also override these via environment variables in GitHub Actions.
  site: process.env.SITE_URL || 'https://shilpagopi1.github.io',
  base: process.env.BASE_PATH || '/book-catalog',
  vite: {
    plugins: [tailwindcss()],
  },
});