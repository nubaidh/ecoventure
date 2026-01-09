import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'EcoVenture Tours',
        short_name: 'EcoVenture',
        description: 'Sustainable adventure tour booking app',
        theme_color: '#2d5a27',
        icons: [
          {
            src: 'https://cdn-icons-png.flaticon.com/512/2942/2942531.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'https://cdn-icons-png.flaticon.com/512/2942/2942531.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})