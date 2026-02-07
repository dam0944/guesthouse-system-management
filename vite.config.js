import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
// import basicSsl from '@vitejs/plugin-basic-ssl'

// https://vite.dev/config/

export default defineConfig({
  // server:{
  //   https:true,  // this enable https
  //   host:'localhost'
  // },
  plugins: [
    vue(),
    // vueDevTools(),
    tailwindcss(),
    // basicSsl(),
  ],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Split node_modules into vendor chunks
          if (id.includes('node_modules')) {
            // Vuestic UI gets its own chunk (usually the biggest)
            if (id.includes('vuestic-ui')) {
              return 'vuestic'
            }
            // Vue ecosystem (vue, vue-router, pinia)
            if (id.includes('vue') || id.includes('pinia') || id.includes('@vue')) {
              return 'vue-vendor'
            }
            // Icons
            if (id.includes('@mdi/font') || id.includes('mdi')) {
              return 'icons'
            }
            // Tailwind (if it's bundled)
            if (id.includes('tailwind')) {
              return 'tailwind'
            }
            // Everything else from node_modules
            return 'vendor'
          }
        }
      }
    },
    // Increase chunk size warning limit (optional)
    chunkSizeWarningLimit: 800,
  }
})