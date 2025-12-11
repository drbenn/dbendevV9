import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/content', '@nuxt/image', '@nuxt/ui', 'shadcn-nuxt', '@nuxtjs/color-mode'],
  colorMode: {
    preference: 'dark'
  },
  css: ['~/assets/css/main.css'],
  vite: {plugins: [ tailwindcss()]},
  fonts: {
    families: [
      // only resolve this font with the `google` provider
      { name: 'Bitter', provider: 'google' },
      { name: 'Faustina', provider: 'google' },
      { name: 'Forum', provider: 'google' },
      { name: 'Merriweather', provider: 'google' }
    ]
  }
})