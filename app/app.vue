<template>
  <UApp>
    <ParticleBackground />
    <div class="relative z-10 flex min-h-screen flex-col">
      <header
        class="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/75"
      >
        <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <NuxtLink to="/" class="flex items-center gap-2.5">
            <span
              class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
            >
              <UIcon name="i-lucide-map-pin" class="h-5 w-5" />
            </span>
            <span class="font-display text-lg font-bold tracking-tight">Geotagger</span>
          </NuxtLink>

          <nav class="hidden items-center gap-1 md:flex">
            <NuxtLink
              v-for="item in nav"
              :key="item.to"
              :to="item.to"
              class="rounded-lg px-3 py-2 text-sm font-medium transition-colors"
              :class="
                route?.path === item.to
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'text-zinc-600 hover:bg-zinc-500/5 hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-400'
              "
            >
              {{ item.label }}
            </NuxtLink>
          </nav>

          <div class="flex items-center gap-2">
            <ClientOnly>
              <UButton
                :icon="colorMode.value === 'dark' ? 'i-lucide-sun' : 'i-lucide-moon'"
                variant="ghost"
                color="neutral"
                aria-label="Toggle color mode"
                @click="toggleColorMode"
              />
              <template #fallback>
                <UButton icon="i-lucide-moon" variant="ghost" color="neutral" aria-label="Toggle color mode" />
              </template>
            </ClientOnly>
            <UButton to="/geotagger" icon="i-lucide-zap" label="Start Geotagging" class="hidden sm:inline-flex" />
            <UButton
              :icon="mobileOpen ? 'i-lucide-x' : 'i-lucide-menu'"
              variant="ghost"
              color="neutral"
              class="md:hidden"
              aria-label="Toggle menu"
              @click="mobileOpen = !mobileOpen"
            />
          </div>
        </div>

        <div v-if="mobileOpen" class="border-t border-zinc-200/70 px-4 py-3 md:hidden dark:border-white/10">
          <NuxtLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="block rounded-lg px-3 py-2 text-sm font-medium"
            :class="
              route?.path === item.to
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                : 'text-zinc-600 dark:text-zinc-300'
            "
            @click="mobileOpen = false"
          >
            {{ item.label }}
          </NuxtLink>
          <UButton to="/geotagger" icon="i-lucide-zap" label="Start Geotagging" block class="mt-2" @click="mobileOpen = false" />
        </div>
      </header>

      <main class="flex-1">
        <NuxtPage />
      </main>

      <footer class="border-t border-zinc-200/70 bg-white/60 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/60">
        <div class="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
          <div class="col-span-2 md:col-span-1">
            <div class="flex items-center gap-2.5">
              <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white">
                <UIcon name="i-lucide-map-pin" class="h-4 w-4" />
              </span>
              <span class="font-display text-lg font-bold">Geotagger</span>
            </div>
            <p class="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Free, browser-based photo geotagging for CBSE projects, photographers, and researchers. No login. No installation.
            </p>
          </div>

          <div>
            <h4 class="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Product</h4>
            <ul class="space-y-3 text-sm">
              <li><NuxtLink to="/geotagger" class="link">Geotagger Tool</NuxtLink></li>
              <li><NuxtLink to="/about" class="link">About</NuxtLink></li>
              <li><NuxtLink to="/vision" class="link">Vision</NuxtLink></li>
              <li><NuxtLink to="/contact" class="link">Contact</NuxtLink></li>
            </ul>
          </div>

          <div>
            <h4 class="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Resources</h4>
            <ul class="space-y-3 text-sm">
              <li><NuxtLink to="/geotagger" class="link">Batch geotagging</NuxtLink></li>
              <li><NuxtLink to="/geotagger" class="link">CSV / GPX / KML export</NuxtLink></li>
              <li><NuxtLink to="/about" class="link">CBSE project guide</NuxtLink></li>
            </ul>
          </div>

          <div>
            <h4 class="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Contact</h4>
            <div class="flex gap-2">
              <a
                href="mailto:contact@geotag.co.in"
                aria-label="Email"
                class="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-all hover:border-emerald-500/40 hover:text-emerald-500 dark:border-white/10 dark:text-zinc-400"
              >
                <UIcon name="i-lucide-mail" class="h-4 w-4" />
              </a>
            </div>
            <p class="mt-4 text-xs text-zinc-500 dark:text-zinc-400">contact@geotag.co.in</p>
          </div>
        </div>

        <div class="border-t border-zinc-200/70 py-5 text-center text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-500">
          &copy; {{ new Date().getFullYear() }} Geotagger. All rights reserved. | Unique Visits: {{ visitCount }}
        </div>
      </footer>
    </div>
  </UApp>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useColorMode } from '#imports'

const route = useRoute()
const colorMode = useColorMode()
const mobileOpen = ref(false)

const visitCount = ref(0)

onMounted(() => {
  const storedCount = localStorage.getItem('visitCount')
  if (storedCount) {
    visitCount.value = parseInt(storedCount, 10)
  } else {
    visitCount.value = 1
  }
  // Increment and save for next visit
  localStorage.setItem('visitCount', (visitCount.value + 1).toString())
})
const nav = [
  { to: '/', label: 'Home' },
  { to: '/geotagger', label: 'Geotagger' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/vision', label: 'Vision' },
]

const toggleColorMode = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

useSeoMeta({
  titleTemplate: (title?: string) =>
    title ? `${title} | Geotagger` : 'Geotagger - Free Photo Geotagging Tool for CBSE Projects',
  description:
    'Geotagger is a free online photo geotagging tool. Add GPS latitude, longitude and altitude to JPEG/PNG EXIF metadata in your browser. Perfect for CBSE school projects. Batch processing, CSV/GPX/KML export.',
  ogType: 'website',
  ogSiteName: 'Geotagger',
  ogTitle: 'Geotagger - Free Photo Geotagging Tool for CBSE Projects',
  ogDescription:
    'Drag and drop photos, place a pin on the map, and write real GPS EXIF data. Batch processing, CSV/GPX/KML export. 100% free and private.',
  ogImage: '/og-image.svg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
  robots: 'index, follow, max-image-preview:large',
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Geotagger',
        url: 'https://geotag.co.in',
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any',
        description:
          'Free online photo geotagging tool for CBSE projects. Write GPS latitude, longitude and altitude into photo EXIF metadata in your browser.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
        featureList: [
          'EXIF GPS writing (latitude, longitude, altitude)',
          'Interactive map picker',
          'Batch processing',
          'CSV/GPX/KML export',
          'Dark mode',
          'Privacy-first, client-side processing',
        ],
      }),
    },
  ],
})
</script>