// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://atmacalog.com',
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'tr',
    locales: ['en', 'es', 'de', 'fr', 'pt', 'tr'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  build: {
    format: 'directory',
    concurrency: 4,
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});