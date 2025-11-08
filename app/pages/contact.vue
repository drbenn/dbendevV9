<script setup lang="ts">
useSeoMeta({
  title: 'Contact',
  description: 'Have questions about our apps or want to collaborate? Get in touch.',
  ogTitle: 'Contact - Get in Touch',
  ogDescription: 'Have questions about our apps or want to collaborate? Get in touch.'
})

const openEmailClient = () => {
  window.location.href = 'mailto:sparkdart.contact@gmail.com'
}
</script>

<template>
  <section class="min-h-[80vh] flex items-start justify-center px-8 py-16 cursor-default">
    <div class="w-full max-w-4xl mx-auto flex flex-col justify-center items-center">
      <!-- Header -->
      <div class="flex flex-col justify-center items-center space-y-8 mb-16">
        <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-center">
          Get in Touch
        </h1>
        
        <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl text-center leading-relaxed">
          Have questions about our apps or want to collaborate?
        </p>
      </div>

      <!-- Contact Card -->
      <div class="max-w-lg">
        <UCard class="px-12 py-8">
          <div class="flex flex-col justify-center items-center space-y-8">
            <!-- Email Section -->
            <div class="flex flex-col justify-center items-center">
              <h2 class="text-2xl font-bold mb-6 text-center">Email Me</h2>
              
              <UButton 
                @click="openEmailClient"
                color="primary"
                size="lg"
                class="gap-3"
              >
                <UIcon name="i-heroicons-envelope" class="w-5 h-5" />
                bennett.daniel@gmail.com
              </UButton>
            </div>
          </div>
        </UCard>
      </div>
    </div>
  </section>
</template>