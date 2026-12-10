<template>
  <div class="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="reveal">
      <div class="flex items-center gap-2">
        <UBadge color="primary" variant="subtle">About</UBadge>
        <UBadge color="neutral" variant="subtle">100% Free</UBadge>
      </div>
      <h1 class="mt-6 font-display text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">About Geotagger</h1>
      <p class="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
        Geotagger is a free online photo geotagging tool built with Nuxt 4 and Vue 3.
        Upload JPEG or PNG images, pick a location on an interactive map, and write GPS
        coordinates into your photos' EXIF metadata. Everything runs in your browser, so your photos are not uploaded to a server.
      </p>
    </div>

    <div class="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
      <div class="glass-card reveal p-8 delay-100">
        <h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-white">Our mission</h2>
        <p class="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-300">
          Geotagging should be accessible to everyone, from photographers and researchers
          to CBSE students working on school projects. No login, no installation, no hidden costs.
        </p>
        <p class="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-300">
          The goal is to make location-based documentation simple, fast, and private so you
          can focus on your project instead of fighting with EXIF tools.
        </p>
      </div>
      
      <div class="glass-card reveal p-8 delay-200">
        <h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-white">Geotagging Reality vs. Myth</h2>
        <p class="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-300">
          **IMPORTANT:** Geotagging your photos (writing GPS EXIF data) **does not** directly improve Google Maps or local SEO rankings. Google strips this data from profiles, and independent studies confirm it is not a ranking factor.
        </p>
        <p class="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-300">
          **What *does* work for #1 local search:** Consistent NAP (Name, Address, Phone), a complete Google Business Profile, recent reviews, and dedicated local pages on your website with *written* content about real projects.
        </p>
      </div>
    </div>
      <div class="glass-card reveal p-8 delay-200">
        <h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-white">Advanced Workflow Features</h2>
        <ul class="mt-4 space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          <li class="flex items-start gap-2">
            <UIcon name="i-lucide-check" class="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
            <span>GPX/KML Track Sync: Batch tag photos using a complete GPS *track log* (e.g., a hike, drone mission) based on timestamp correlation.</span>
          </li>
          <li class="flex items-start gap-2">
            <UIcon name="i-lucide-check" class="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
            <span>Metadata Privacy: One-click feature to strip *all* EXIF data before client delivery/upload. Essential for professionalism.</span>
          </li>
          <li class="flex items-start gap-2">
            <UIcon name="i-lucide-check" class="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
            <span>File Naming: Option to embed Town, State, and Country data directly into the image filename for systematic organization.</span>
          </li>
          <li class="flex items-start gap-2">
            <UIcon name="i-lucide-check" class="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
            <span>Browser Workflow: Runs entirely in the browser (like GeoTag.world), ensuring photos stay private and no server upload is needed.</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="glass-card reveal mt-8 p-8 delay-300">
      <h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-white">Technology</h2>
      <div class="mt-4 flex flex-wrap gap-2">
        <UBadge color="neutral" variant="subtle">Nuxt 4</UBadge>
        <UBadge color="neutral" variant="subtle">Vue 3</UBadge>
        <UBadge color="neutral" variant="subtle">Tailwind CSS v4</UBadge>
        <UBadge color="neutral" variant="subtle">Nuxt UI</UBadge>
        <UBadge color="neutral" variant="subtle">Leaflet + OpenStreetMap</UBadge>
        <UBadge color="neutral" variant="subtle">piexifjs</UBadge>
        <UBadge color="neutral" variant="subtle">Three.js</UBadge>
      </div>
    </div>

    <div class="reveal mt-10 flex justify-center delay-400">
      <UButton to="/geotagger" size="lg" icon="i-lucide-map-pin" class="rounded-full px-8">Try the tool</UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'About Geotagger',
  description:
    'Learn about Geotagger, a free, privacy-first online photo geotagging tool for CBSE projects. Built with Nuxt 4 and Vue 3.',
  ogTitle: 'About Geotagger',
  ogDescription: 'Free, privacy-first photo geotagging for CBSE students and photographers.',
})
useReveal()
</script>