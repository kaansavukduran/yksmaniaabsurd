import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'version.json', 'art/*.jpg', 'art/*.webp', 'sprites/*.webp'],
      manifest: {
        name: 'ÖSYM Mania: Absürd Akademi',
        short_name: 'Absürd Akademi',
        description: 'Tüm TYT ve AYT Sayısal derslerini animasyonlu absürd hikâye, 12 mini-oyun, RPG boss savaşları ve gerçek YKS denemeleriyle öğreten etkileşimli uygulama.',
        theme_color: '#102931',
        background_color: '#fdf8ec',
        display: 'standalone',
        lang: 'tr',
        icons: [
          {
            src: './favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
          },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,svg,webp,jpg,png,json}'],
      },
    }),
  ],
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) return 'vendor-icons';
            return 'vendor-react';
          }
          const subjMatch = id.match(/src\/data\/subjects\/([^/.]+)/);
          if (subjMatch) {
            return `subject-${subjMatch[1]}`;
          }
          return undefined;
        },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['src/tests/**/*.test.ts'],
  },
});
