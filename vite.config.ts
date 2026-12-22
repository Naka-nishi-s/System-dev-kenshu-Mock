import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 127.0.0.1 で待ち受ける（既定の localhost だと IPv6 の ::1 だけになり、ブラウザから開けないことがある）
export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
});
