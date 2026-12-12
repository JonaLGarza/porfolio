import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig(({ isSsrBuild }) => ({
  base: '/porfolio/',
  // The SSR bundle is only used at build time to prerender pages; bundle deps into it.
  ssr: { noExternal: true },
  build: isSsrBuild
    ? { rollupOptions: { input: { "entry-server": "src/entry-server.tsx", site: "src/seo/site.ts" } } }
    : {
    rollupOptions: {
      output: {
        // Rarely-changing vendors get their own long-cached chunk.
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-dom/client", "react-router-dom"],
          i18n: ["i18next", "react-i18next"],
        },
      },
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    tsconfigPaths({
      projects: ['tsconfig.app.json'],
    }),
    !isSsrBuild && visualizer({
      open: false,
      filename: 'bundle-stats.html',
      template: 'treemap', // 'treemap', 'sunburst', or 'network'
      gzipSize: true,
      brotliSize: true,
    })
  ],
}));
