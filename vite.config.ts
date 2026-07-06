import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    watch: {
      usePolling: process.env.VITE_USE_POLLING === 'true',
      interval: 100,
    },
  },
  preview: {
    host: '0.0.0.0',
    strictPort: true,
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('chart.js') || id.includes('react-chartjs-2')) {
            return 'charts'
          }
          if (id.includes('@supabase')) {
            return 'supabase'
          }
        },
      },
    },
  },
})
