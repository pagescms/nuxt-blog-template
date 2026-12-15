export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content'],
  css: ['~/assets/blog.css'],
  nitro: { prerender: { crawlLinks: true } },
})
