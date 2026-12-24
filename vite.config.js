import { defineConfig } from 'vite';

export default defineConfig({
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 4096,
    target: 'es2020'
  },
  server: {
    port: 5173,
    strictPort: false
  }
});
