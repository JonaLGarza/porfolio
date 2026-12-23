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
    ? { rolldownOptions: { input: { "entry-server": "src/entry-server.tsx", site: "src/seo/site.ts" } } }
    : {
    rolldownOptions: {
      output: {
        // Rarely-changing vendors get their own long-cached chunk.
        codeSplitting: {
          groups: [
            { name: "react-vendor", test: /[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/ },
            { name: "i18n", test: /[\\/]node_modules[\\/](i18next|react-i18next)[\\/]/ },
          ],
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
