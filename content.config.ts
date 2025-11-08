import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
  collections: {
  policies: defineCollection({
        source: '**/*.md', 
        type: 'page', 
      }),
    }
})