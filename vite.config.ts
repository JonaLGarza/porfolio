import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { visualizer } from 'rollup-plugin-visualizer';
import { staticRoutes } from './build/staticRoutes';

export default defineConfig(() => ({
  base: '/porfolio/',
  build: {
    rollupOptions: {
      output: {
        // Rarely-changing vendors get their own long-cached chunk.
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-dom/client", "react-router-dom"],
          i18n: ["i18next", "react-i18next", "i18next-browser-languagedetector"],
        },
      },
    },
  },
  plugins: [
    react(),
    staticRoutes(),
    tailwindcss(),
    tsconfigPaths({
      projects: ['tsconfig.app.json'],
    }),
    visualizer({
      open: false,
      filename: 'bundle-stats.html',
      template: 'treemap', // 'treemap', 'sunburst', or 'network'
      gzipSize: true,
      brotliSize: true,
    })
  ],
}));
