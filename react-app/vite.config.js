import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/ra-transport-work-hours/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
