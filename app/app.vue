<script setup lang="ts">
  const colorMode = useColorMode()

  const color = computed(() => colorMode.value === 'dark' ? '#171717' : 'white')

  useHead({
    meta: [
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { key: 'theme-color', name: 'theme-color', content: color }
    ],
    // link: [
    //   { rel: 'icon', href: '/favicon.ico' }
    // ],
    htmlAttrs: {
      lang: 'en',
      'data-theme': 'dark'
    }
  })

  useSeoMeta({
    // ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/landing-light.png',
    // twitterImage: 'https://ui.nuxt.com/assets/templates/nuxt/landing-light.png',
    // twitterCard: 'summary_large_image'
  })
</script>


<template>
  <div class="flex flex-col min-h-screen">
    <UApp>
      <AppHeader />
      <main class="flex flex-1 justify-center">
        <div class="w-full max-w-[98rem] px-4 sm:px-6 lg:px-8 py-8 md:py-16 lg:py-28">
          <NuxtPage />
        </div>
      </main>
      <AppFooter />
    </UApp>

  </div>
</template>