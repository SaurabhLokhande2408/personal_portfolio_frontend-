import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

/**
 * Zero-dependency build-time pre-compression plugin.
 * Emits .gz (Gzip) and .br (Brotli max quality) alongside dist assets so
 * static hosts / CDNs can serve compressed bundles with zero runtime CPU overhead.
 */
function precompressAssetsPlugin() {
  const compressible = new Set(['.js', '.css', '.html', '.svg', '.json']);
  const minBytes = 1024;

  return {
    name: 'precompress-assets',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      if (!fs.existsSync(distDir)) return;

      const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
            continue;
          }
          const ext = path.extname(entry.name);
          if (!compressible.has(ext)) continue;

          const data = fs.readFileSync(full);
          if (data.length < minBytes) continue;

          const gz = zlib.gzipSync(data, { level: zlib.constants.Z_BEST_COMPRESSION });
          fs.writeFileSync(`${full}.gz`, gz);

          const br = zlib.brotliCompressSync(data, {
            params: {
              [zlib.constants.BROTLI_PARAM_QUALITY]: zlib.constants.BROTLI_MAX_QUALITY,
            },
          });
          fs.writeFileSync(`${full}.br`, br);
        }
      };

      walk(distDir);
    },
  };
}

export default defineConfig({
  plugins: [react(), precompressAssetsPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    assetsInlineLimit: 4096, // Inlines tiny <4KB cursor assets to eliminate extra RTTs
    reportCompressedSize: true,
    rollupOptions: {
      output: {
        // Granular long-term cacheable vendor chunks
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
