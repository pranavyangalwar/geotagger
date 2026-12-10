<template>
  <div
    class="glass-card group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/10"
  >
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    ></div>
    <div class="relative">
      <div
        class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 transition-transform duration-300 group-hover:scale-110 dark:text-emerald-400"
      >
        <UIcon :name="icon" class="h-6 w-6" />
      </div>
      <h3 class="font-display text-lg font-semibold">{{ title }}</h3>
      <p class="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{{ description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ icon: string; title: string; description: string }>()
</script>
