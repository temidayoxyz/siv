import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/siv/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        collection: resolve(__dirname, 'collection.html'),
        studio: resolve(__dirname, 'studio.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
