export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxtjs/color-mode',
  ],
  css: [
    '~/assets/css/main.css',
  ],
  devtools: { enabled: true },
  ssr: false, // Important: Disable server-side rendering for static web apps/WebView
})