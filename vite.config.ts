import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const basePath = process.env.VITE_BASE_PATH || '/competency-desk/';

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'icons/icon.svg',
        'icons/pwa-192x192.png',
        'icons/pwa-512x512.png',
        'catalog/master-catalog.json',
        'catalog/reference-registry.json',
      ],
      manifest: {
        id: basePath,
        name: 'Competency Desk — Free Web Edition',
        short_name: 'Competency Desk',
        description:
          'Offline-first PWA for professional certification preparation, academic assessment, and cross-domain competency development by Widiru Studio.',
        theme_color: '#0d261e',
        background_color: '#090f0d',
        display: 'standalone',
        orientation: 'any',
        scope: basePath,
        start_url: basePath,
        lang: 'en',
        icons: [
          {
            src: 'icons/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icons/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'icons/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: 'icons/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
          },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,svg,json,webmanifest}'],
        globIgnores: ['question-packs/**/*.json', 'catalog/**/*.json'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        navigateFallback: `${basePath}index.html`,
        navigateFallbackDenylist: [/^\/api\//],
        runtimeCaching: [
          {
            urlPattern: /\/catalog\/.*\.json$/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'cd-catalog-v2',
              networkTimeoutSeconds: 3,
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
          {
            urlPattern: /\/question-packs\/.*\.json(\.gz)?$/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'cd-question-packs-v2',
              networkTimeoutSeconds: 4,
              expiration: {
                maxEntries: 250,
                maxAgeSeconds: 60 * 60 * 24 * 90,
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  esbuild: {
    drop: ['debugger'],
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          storage: ['dexie', 'zustand', 'fflate'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
