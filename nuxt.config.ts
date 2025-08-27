export default defineNuxtConfig({
  ssr: true,
  app: {
    head: {
      title: 'Contadores (Nuxt 3)',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'App de contadores con Nuxt 3 + Pinia' }
      ]
    }
  },
  css: ['@/assets/main.css'],
  modules: ['@pinia/nuxt'],
  plugins: [
    { src: '~/plugins/persist.client.ts', mode: 'client' },
    { src: '~/plugins/emitter.client.ts', mode: 'client' }
  ]
})
