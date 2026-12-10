<template>
  <div class="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="reveal">
      <div class="flex items-center gap-2">
        <UBadge color="primary" variant="subtle">Vision</UBadge>
        <UBadge color="neutral" variant="subtle">Roadmap</UBadge>
      </div>
      <h1 class="mt-6 font-display text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">Our vision</h1>
      <p class="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
        Geotagger started as a simple way to help CBSE students add GPS coordinates to project photos.
        The goal is to make it the most trusted, privacy-first geotagging tool for students, photographers, and researchers.
      </p>
    </div>

    <div class="glass-card reveal mt-12 p-8 delay-100">
      <h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-white">What we believe</h2>
      <ul class="mt-5 space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        <li class="flex items-start gap-2">
          <UIcon name="i-lucide-check" class="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
          <span><span class="font-medium text-zinc-900 dark:text-white">Privacy by default.</span> Photos should be processed on your device whenever possible.</span>
        </li>
        <li class="flex items-start gap-2">
          <UIcon name="i-lucide-check" class="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
          <span><span class="font-medium text-zinc-900 dark:text-white">Free and accessible.</span> Core geotagging should not require an account or payment.</span>
        </li>
        <li class="flex items-start gap-2">
          <UIcon name="i-lucide-check" class="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
          <span><span class="font-medium text-zinc-900 dark:text-white">Useful outputs.</span> Real EXIF GPS data plus exports like CSV, GPX, and KML for real workflows.</span>
        </li>
      </ul>
    </div>

    <h2 class="reveal mt-14 font-display text-2xl font-bold text-zinc-900 dark:text-white delay-200">Roadmap</h2>
    <div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
      <div class="glass-card reveal p-6 delay-200">
        <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <UIcon name="i-lucide-smartphone" class="h-5 w-5" />
        </div>
        <h3 class="mt-4 font-display text-lg font-semibold text-zinc-900 dark:text-white">Mobile app</h3>
        <p class="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          A mobile version for geotagging photos on the go, with the same privacy-first approach.
        </p>
      </div>
      <div class="glass-card reveal p-6 delay-300">
        <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <UIcon name="i-lucide-layers" class="h-5 w-5" />
        </div>
        <h3 class="mt-4 font-display text-lg font-semibold text-zinc-900 dark:text-white">Better batch tools</h3>
        <p class="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Per-photo locations, map previews in the list, and ZIP downloads for large batches.
        </p>
      </div>
      <div class="glass-card reveal p-6 delay-400">
        <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <UIcon name="i-lucide-file-output" class="h-5 w-5" />
        </div>
        <h3 class="mt-4 font-display text-lg font-semibold text-zinc-900 dark:text-white">More exports</h3>
        <p class="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          More formats and report-friendly outputs for school submissions and field documentation.
        </p>
      </div>
    </div>

    <div class="reveal mt-10 flex justify-center delay-400">
      <UButton to="/geotagger" size="lg" icon="i-lucide-arrow-right" trailing class="rounded-full px-8">Start geotagging</UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Vision',
  description:
    'The vision behind Geotagger: a free, privacy-first photo geotagging tool for CBSE students, photographers, and researchers.',
  ogTitle: 'Vision - Geotagger',
  ogDescription: 'A free, privacy-first photo geotagging tool. See what we are building next.',
})
useReveal()
</script>
