<template>
  <div class="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="reveal">
      <div class="flex items-center gap-2">
        <UBadge color="primary" variant="subtle">Contact</UBadge>
      </div>
      <h1 class="mt-6 font-display text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">Contact us</h1>
      <p class="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
        Have a question about Geotagger, a CBSE project requirement, or a feature request? Send a message and we'll get back to you.
      </p>
    </div>

    <div class="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
      <div class="glass-card reveal p-8 delay-100">
        <h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-white">Get in touch</h2>
        <p class="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          Email is the fastest way to reach us.
        </p>

        <div class="mt-6 space-y-4">
          <div class="flex items-start gap-3">
            <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <UIcon name="i-lucide-mail" class="h-4 w-4" />
            </div>
            <div>
              <p class="font-medium text-zinc-900 dark:text-white">Email</p>
              <a href="mailto:contact@geotag.co.in" class="text-sm text-emerald-600 hover:underline dark:text-emerald-400">contact@geotag.co.in</a>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <UIcon name="i-lucide-globe" class="h-4 w-4" />
            </div>
            <div>
              <p class="font-medium text-zinc-900 dark:text-white">Website</p>
              <a href="https://geotag.co.in" class="text-sm text-emerald-600 hover:underline dark:text-emerald-400">geotag.co.in</a>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <UIcon name="i-lucide-clock" class="h-4 w-4" />
            </div>
            <div>
              <p class="font-medium text-zinc-900 dark:text-white">Response time</p>
              <p class="text-sm text-zinc-600 dark:text-zinc-400">We usually reply within 24 hours.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="glass-card reveal p-8 delay-200">
        <h2 class="font-display text-xl font-semibold text-zinc-900 dark:text-white">Send a message</h2>
        <form class="mt-5 space-y-4" @submit.prevent="handleSubmit">
          <UFormField label="Name">
            <UInput v-model="form.name" placeholder="Your name" required />
          </UFormField>
          <UFormField label="Email">
            <UInput v-model="form.email" type="email" placeholder="you@example.com" required />
          </UFormField>
          <UFormField label="Message">
            <UTextarea v-model="form.message" :rows="5" placeholder="How can we help?" required />
          </UFormField>
          <p v-if="error" class="text-sm text-red-600 dark:text-red-400">{{ error }}</p>
          <UButton type="submit" icon="i-lucide-send" class="w-full justify-center">Open in email app</UButton>
        </form>
        <p class="mt-3 text-xs text-zinc-500 dark:text-zinc-400">This opens your default email app with the message pre-filled.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Contact',
  description: 'Contact the Geotagger team for questions, CBSE project help, or feature requests.',
})

useReveal()

const form = reactive({ name: '', email: '', message: '' })
const error = ref('')

function handleSubmit() {
  error.value = ''
  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
    error.value = 'Please fill in all fields.'
    return
  }
  const subject = encodeURIComponent('Geotagger inquiry')
  const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
  window.location.href = `mailto:contact@geotag.co.in?subject=${subject}&body=${body}`
}
</script>
