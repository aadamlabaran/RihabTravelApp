import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // This tells Vite to generate the PWA files even while you are testing on localhost
      devOptions: {
        enabled: true 
      },
      manifest: {
        name: 'Rihab Travel AND TOUR LTD',
        short_name: 'Rihab App',
        description: 'Premium travel and tour management software.',
        theme_color: '#0072ff',
        background_color: '#ffffff',
        display: 'standalone', // This makes it look like a native app without browser tabs
        icons: [
          {
            src: '/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
});