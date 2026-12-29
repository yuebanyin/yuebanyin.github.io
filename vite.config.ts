import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { siteConfig } from './src/data/site.config'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-html-metadata',
      transformIndexHtml: (html) =>
        html
          .replaceAll('__SITE_TITLE__', siteConfig.seo.title)
          .replaceAll('__SITE_DESCRIPTION__', siteConfig.seo.description),
    },
  ],
  base: process.env.VITE_BASE_PATH || '/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
