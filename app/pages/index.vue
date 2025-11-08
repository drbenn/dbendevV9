<script setup lang="ts">
// const { data: page } = await useAsyncData('index', () => queryCollection('landing').path('/').first())
// if (!page.value) {
//   throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
// }

// const title = page.value.seo?.title || page.value.title
// const description = page.value.seo?.description || page.value.description

useSeoMeta({
  titleTemplate: '',
  title: 'DanBennett.dev',
  ogTitle: 'DanBennett.dev',
  // description: 'a description',
  // ogDescription: 'a description',
  // ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/docs-light.png',
  // twitterImage: 'https://ui.nuxt.com/assets/templates/nuxt/docs-light.png'
})
</script>

<template>
  <div class="cursor-default">
    <section class="hero-section flex flex-col items-center justify-start min-h-[20vh] md:min-h-[20vh] lg:min-h-[20vh] px-8 md:px-16 lg:px-24">
      <div class="text-center max-w-7xl mx-auto  pt-8">
        <h1 class="text-[14vw] sm:text-[6rem] md:text-[8rem] lg:text-[15vw] xl:text-[12rem] font-bold mb-6 
        bg-clip-text 
        text-transparent 
        bg-linear-to-r from-sky-100 via-rose-300  to-zinc-100
        
        ">
          DanBennett.dev
        </h1>
      </div>
    </section>
  </div>

</template>