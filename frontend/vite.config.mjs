import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config for React SPA. In production, the built files
// will be copied into backend/public for Azure deployment.

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:5000'
    }
  }
});


