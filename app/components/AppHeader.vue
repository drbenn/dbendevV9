<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
// import { useColorMode } from '@nuxtjs/color-mode'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { Button } from '@/components/ui/button'
import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet'
import { Sun, Moon, Menu } from 'lucide-vue-next'

// Register GSAP plugins
gsap.registerPlugin(ScrollToPlugin)

// State
const scrollY = ref(0)
const isDarkMode = ref(false)
const activeTheme = ref<'light' | 'dark'>('light')
const colorMode = useColorMode()

// Emit for parent component
const emit = defineEmits<{
  selectedTheme: [theme: 'light' | 'dark']
}>()

// Handle window scroll
const handleWindowScroll = () => {
  scrollY.value = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop
}

// Smooth scroll to section with GSAP
const scrollToSection = (event: Event, targetId: string) => {
  event.preventDefault()
  gsap.to(window, {
    duration: 1.5,
    scrollTo: {
      y: targetId,
      offsetY: 64
    },
    ease: 'power2.inOut'
  })
}

// Close drawer and scroll (for mobile)
const scrollToSectionAndCloseDrawer = (event: Event, targetId: string) => {
  scrollToSection(event, targetId)
  // The Sheet component handles closing automatically
}

// Theme management
const selectTheme = () => {
  if (activeTheme.value === 'light') {
    activeTheme.value = 'dark'
    isDarkMode.value = true
    colorMode.preference = 'dark'
  } else {
    activeTheme.value = 'light'
    isDarkMode.value = false
    colorMode.preference = 'light'
  }
  emit('selectedTheme', isDarkMode.value ? 'dark' : 'light')
}

// Lifecycle
onMounted(() => {
  handleWindowScroll()
  // Set initial theme based on color-mode
  // isDarkMode.value = colorMode.isDark || false
  activeTheme.value = isDarkMode.value ? 'dark' : 'light'
  
  window.addEventListener('scroll', handleWindowScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleWindowScroll)
})
</script>
<template>
  <div
    :class="[
      'fixed z-40 top-0 w-full transition-colors duration-200 ease-in-out',
      scrollY > 15
        ? 'bg-white/10 backdrop-blur-xs shadow-xs border-b border-zinc-100 dark:border-zinc-800'
        : 'bg-transparent'
    ]"
  >
    <div class="w-[90vw] sm:w-[90vw] md:w-[85vw] lg:w-[80vw] max-w-7xl mx-auto">
      <div
        :class="[
          'flex justify-between items-center transition-all duration-300 ease-in-out',
          scrollY > 15 ? 'h-7' : 'h-16'
        ]"
      >
        <!-- Logo/Home Link -->
        <div class="flex items-center cursor-pointer">
          <a
            href="#top"
            @click="scrollToSection($event, '#top')"
            class="flex items-center hover:no-underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Back to top, Home"
          >
            <div
              :class="[
                'font-semibold transition-all duration-300 ease-in-out text-base-content visited:text-base-content hover:text-primary active:text-base-content focus:text-primary',
                scrollY > 15 ? 'text-base text-red-400' : 'text-xl'
              ]"
            >
              danbennett.dev
            </div>
          </a>
        </div>

        <!-- Desktop Navigation -->
        <nav
          class="hidden sm:flex items-center gap-6"
          aria-label="Main navigation"
        >
          <!-- Theme Toggle -->
          <Button
            variant="ghost"
            size="icon"
            @click="selectTheme"
            class="h-6 w-6 rounded-full transition duration-150 ease-in-out hover:bg-gray-400"
            aria-label="Toggle theme"
          >
            <Sun
              v-if="!isDarkMode"
              class="h-4 w-4 transition-transform"
            />
            <Moon
              v-else
              class="h-4 w-4 transition-transform"
            />
          </Button>

          <!-- Navigation Links -->
          <a
            href="#projects-section"
            @click="scrollToSection($event, '#projects-section')"
            class="hover:underline font-medium px-2 py-1 transition-colors duration-200 ease-in-out text-base-content hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Projects
          </a>
          <a
            href="#about"
            @click="scrollToSection($event, '#about')"
            class="hover:underline font-medium px-2 py-1 transition-colors duration-200 ease-in-out text-base-content hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            About
          </a>
          <a
            href="#contact"
            @click="scrollToSection($event, '#contact')"
            class="hover:underline font-medium px-2 py-1 transition-colors duration-200 ease-in-out text-base-content hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Contact
          </a>
        </nav>

        <!-- Mobile Menu Button -->
        <div class="block sm:hidden">
          <Sheet>
            <SheetTrigger as-child>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open mobile navigation"
              >
                <Menu class="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav class="flex flex-col gap-4 mt-8">
                <a
                  href="#top"
                  @click="scrollToSectionAndCloseDrawer($event, '#top')"
                  class="text-lg hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Home
                </a>
                <a
                  href="#projects-section"
                  @click="scrollToSectionAndCloseDrawer($event, '#projects-section')"
                  class="text-lg hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Projects
                </a>
                <a
                  href="#about"
                  @click="scrollToSectionAndCloseDrawer($event, '#about')"
                  class="text-lg hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  About
                </a>
                <a
                  href="#contact"
                  @click="scrollToSectionAndCloseDrawer($event, '#contact')"
                  class="text-lg hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Contact
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  </div>
</template>