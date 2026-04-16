import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    historyApiFallback: true,
    host: true, // Listen on all local IPs
    port: 5174,
    hmr: {
      clientPort: 443, // Ensure HMR works over ngrok HTTPS
    },
    allowedHosts: true
  },
})
