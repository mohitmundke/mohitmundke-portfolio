import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function copyStaticAssetsPlugin() {
  return {
    name: 'copy-static-assets',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) {
        fs.mkdirSync(distDir, { recursive: true });
      }

      const imgSources = ['public/images', 'images'];
      for (const src of imgSources) {
        const fullSrc = path.resolve(__dirname, src);
        if (fs.existsSync(fullSrc)) {
          const dest = path.join(distDir, 'images');
          if (fs.cpSync) {
            fs.cpSync(fullSrc, dest, { recursive: true });
          }
          console.log(`[build] Copied ${src} to dist/images`);
          break;
        }
      }

      // Copy portal directory to dist/portal
      const portalSrc = path.resolve(__dirname, 'portal');
      if (fs.existsSync(portalSrc)) {
        const dest = path.join(distDir, 'portal');
        if (fs.cpSync) {
          fs.cpSync(portalSrc, dest, { recursive: true });
        }
        console.log(`[build] Copied portal to dist/portal`);
      }
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    copyStaticAssetsPlugin(),
  ],
  build: {
    target: 'es2022',
    minify: 'esbuild',
    cssMinify: 'esbuild',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5174,
  },
});
