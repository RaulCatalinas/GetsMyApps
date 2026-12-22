// @ts-check
import { defineConfig } from 'astro/config'

// Plugins
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

// Integrations
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import vercel from '@astrojs/vercel'
import robotsTxt from 'astro-robots-txt'

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [
      tailwindcss({
        optimize: true
      }),
      babel({
        parallel: true,
        plugins: ['babel-plugin-react-compiler']
      })
    ]
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false
    }
  },

  site: 'https://gets-my-apps.vercel.app',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } }
    }),
    robotsTxt(),
    react()
  ],
  adapter: vercel({
    imageService: false
  }),
  output: 'server'
})
