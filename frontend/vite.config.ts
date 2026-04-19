import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // This makes Vite listen on all network interfaces
    host: '0.0.0.0', 
    port: 5173,      // You can specify your preferred port here
    strictPort: true, // Recommended: fails if the port is already in use
  }
})
