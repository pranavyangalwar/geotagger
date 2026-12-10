<template>
  <div class="relative overflow-hidden">
    <!-- Hero -->
    <section class="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-14 pt-20 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-4xl text-center">
        <div class="reveal inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>
          100% Free &bull; No Login Required
        </div>

        <h1 class="reveal mt-8 font-display text-5xl font-bold tracking-tight text-zinc-900 delay-100 dark:text-white sm:text-6xl lg:text-7xl">
          Geotagger
          <br />
          <span class="text-gradient animate-gradient-x">Free Photo Geotagging Tool</span>
        </h1>

        <p class="reveal mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 delay-200 dark:text-zinc-300 sm:text-xl">
          Drag and drop images and write precise GPS coordinates into EXIF metadata. 📸 **100% in-browser privacy—your photos never leave your device.** Free, no sign-up, and perfect for local SEO and CBSE projects.
        </p>

        <div class="reveal mt-10 flex flex-col items-center justify-center gap-4 delay-300 sm:flex-row">
          <UButton to="/geotagger" size="xl" icon="i-lucide-map-pin" class="rounded-full px-8 shadow-lg shadow-emerald-500/25">
            Start Geotagging
          </UButton>
          <UButton
            size="xl"
            variant="outline"
            color="neutral"
            icon="i-lucide-arrow-down"
            class="rounded-full px-8"
            @click="scrollToFeatures"
          >
            How It Works
          </UButton>
        </div>
      </div>

      <!-- Stats -->
      <div class="reveal mt-16 grid w-full max-w-4xl grid-cols-2 gap-4 delay-400 sm:grid-cols-4">
        <div class="glass-card p-5 text-center">
          <div class="stat-num font-display text-3xl font-bold text-emerald-600 dark:text-emerald-400" data-count="100" data-suffix="%">0%</div>
          <div class="mt-1 text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Free</div>
        </div>
        <div class="glass-card p-5 text-center">
          <div class="stat-num font-display text-3xl font-bold text-emerald-600 dark:text-emerald-400" data-count="120" data-suffix=" m">0 m</div>
          <div class="mt-1 text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">CBSE Altitude Default</div>
        </div>
        <div class="glass-card p-5 text-center">
          <div class="stat-num font-display text-3xl font-bold text-emerald-600 dark:text-emerald-400" data-count="10" data-suffix=" MB">0 MB</div>
          <div class="mt-1 text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Max File Size</div>
        </div>
        <div class="glass-card p-5 text-center">
          <div class="font-display text-3xl font-bold text-emerald-600 dark:text-emerald-400">Local</div>
          <div class="mt-1 text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Browser Processing</div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="border-y border-zinc-200/70 bg-white/40 py-24 dark:border-white/10 dark:bg-zinc-900/40">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="reveal mx-auto mb-16 max-w-2xl text-center">
          <p class="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Features</p>
          <h2 class="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">Everything you need for photo geotagging</h2>
          <p class="mt-4 text-zinc-600 dark:text-zinc-400">Simple tools that write real GPS EXIF data without uploading your photos to a server.</p>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
          <FeatureCard
            class="reveal delay-100"
            icon="i-lucide-upload"
            title="Drag & Drop Upload"
            description="Upload JPEG, PNG, and WebP images up to 10MB each. Preview files before applying location data."
          />
          <FeatureCard
            class="reveal delay-200"
            icon="i-lucide-map"
            title="Interactive Map"
            description="Pick a location on an OpenStreetMap-powered map. Click to place a marker or search by place name."
          />
          <FeatureCard
            class="reveal delay-300"
            icon="i-lucide-crosshair"
            title="EXIF GPS Writing"
            description="Write latitude, longitude, and altitude into image EXIF metadata right in your browser."
          />
          <FeatureCard
            class="reveal delay-100"
            icon="i-lucide-layers"
            title="Batch Processing"
            description="Apply the same coordinates to multiple images at once. Handy for photo sets from one location."
          />
          <FeatureCard
            class="reveal delay-200"
            icon="i-lucide-download"
            title="Export Options"
            description="Download geotagged images and export metadata as CSV, GPX, or KML for reports and GIS tools."
          />
          <FeatureCard
            class="reveal delay-300"
            icon="i-lucide-shield-check"
            title="Privacy First"
            description="Your images stay on your device. Geotagging happens locally in the browser."
          />
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section class="py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="reveal mx-auto mb-16 max-w-2xl text-center">
          <p class="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">How it works</p>
          <h2 class="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">Three simple steps</h2>
        </div>

        <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div class="reveal glass-card p-8 text-center delay-100">
            <div class="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-2xl font-bold text-emerald-600 dark:text-emerald-400">1</div>
            <h3 class="font-display text-lg font-semibold text-zinc-900 dark:text-white">Upload images</h3>
            <p class="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Drag and drop your photos or pick them from your device. JPEG, PNG, and WebP are supported.</p>
          </div>
          <div class="reveal glass-card p-8 text-center delay-200">
            <div class="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-2xl font-bold text-emerald-600 dark:text-emerald-400">2</div>
            <h3 class="font-display text-lg font-semibold text-zinc-900 dark:text-white">Pick a location</h3>
            <p class="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Click the map, search for a place, or use your current location to set GPS coordinates.</p>
          </div>
          <div class="reveal glass-card p-8 text-center delay-300">
            <div class="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-2xl font-bold text-emerald-600 dark:text-emerald-400">3</div>
            <h3 class="font-display text-lg font-semibold text-zinc-900 dark:text-white">Apply & download</h3>
            <p class="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Write the GPS data into your photos and download the geotagged images or metadata exports.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CBSE section -->
    <section class="border-t border-zinc-200/70 bg-white/40 py-24 dark:border-white/10 dark:bg-zinc-900/40">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="reveal mx-auto max-w-3xl text-center">
          <span class="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">CBSE School Projects</span>
          <h2 class="mt-5 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">Built for CBSE geography &amp; science projects</h2>
          <p class="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            Geotagging is often required for field visits, surveys, and location-based documentation. Geotagger makes it quick to add accurate GPS coordinates to project photos.
          </p>
        </div>

        <div class="reveal mt-12 grid grid-cols-1 gap-4 delay-100 sm:grid-cols-2">
          <div class="glass-card flex items-start gap-3 p-5">
            <div class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <UIcon name="i-lucide-check" class="h-4 w-4" />
            </div>
            <div>
              <p class="font-medium text-zinc-900 dark:text-white">Latitude, longitude &amp; altitude EXIF</p>
              <p class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Altitude defaults to 120 m, a common CBSE requirement.</p>
            </div>
          </div>
          <div class="glass-card flex items-start gap-3 p-5">
            <div class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <UIcon name="i-lucide-check" class="h-4 w-4" />
            </div>
            <div>
              <p class="font-medium text-zinc-900 dark:text-white">Multiple export formats</p>
              <p class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Download CSV, GPX, KML, or geotagged images.</p>
            </div>
          </div>
          <div class="glass-card flex items-start gap-3 p-5">
            <div class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <UIcon name="i-lucide-check" class="h-4 w-4" />
            </div>
            <div>
              <p class="font-medium text-zinc-900 dark:text-white">Privacy first</p>
              <p class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Photos are processed locally and never uploaded to a server.</p>
            </div>
          </div>
          <div class="glass-card flex items-start gap-3 p-5">
            <div class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <UIcon name="i-lucide-check" class="h-4 w-4" />
            </div>
            <div>
              <p class="font-medium text-zinc-900 dark:text-white">100% free</p>
              <p class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">No account, no subscription, no hidden costs.</p>
            </div>
          </div>
        </div>

        <div class="reveal mt-10 text-center delay-200">
          <UButton to="/geotagger" size="lg" icon="i-lucide-arrow-right" trailing class="rounded-full px-8">
            Open Geotagger
          </UButton>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import FeatureCard from '~/components/geotagger/FeatureCard.vue'

const { $router } = useNuxtApp()

useSeoMeta({
  title: 'Free Photo Geotagging Tool for CBSE Projects',
  description:
    'Geotag photos in your browser. Add GPS latitude, longitude and altitude to JPEG/PNG EXIF metadata. Free, private, and perfect for CBSE school projects.',
  ogTitle: 'Geotagger - Free Photo Geotagging Tool for CBSE Projects',
  ogDescription:
    'Drag and drop photos, pick a location on the map, and write real GPS EXIF data. 100% free and private.',
})

const scrollToFeatures = () => {
  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
}

useReveal()
useCountUp()
</script>
