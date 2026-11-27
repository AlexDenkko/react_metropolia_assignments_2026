import react from '@vitejs/plugin-react';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => ({
  plugins: [react()],
  base: loadEnv(mode, '.', 'VITE_').VITE_BASE_PATH || '/',
}));
