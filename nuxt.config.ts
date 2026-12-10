export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxtjs/color-mode'],
  ssr: false, // Important: Disable server-side rendering for static web apps/WebView
  devtools: { enabled: true },
})