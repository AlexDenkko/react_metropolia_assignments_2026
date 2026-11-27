import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => ({
  plugins: [react(), tailwindcss()],
  base: loadEnv(mode, '.', 'VITE_').VITE_BASE_PATH || '/',
}));
