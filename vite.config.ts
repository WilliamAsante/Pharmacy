import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Enable minification
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
    // Optimize chunks
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate vendor libraries
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'supabase': ['@supabase/supabase-js'],
          // Admin section in separate chunk
          'admin': [
            './src/admin/layouts/AdminLayout.tsx',
            './src/admin/context/AdminContext.tsx',
            './src/admin/context/AuthContext.tsx',
          ],
        },
      },
    },
    // Target modern browsers for better compression
    target: 'ES2020',
    // CSS code splitting
    cssCodeSplit: true,
    // Source maps for production (can be disabled for smaller build)
    sourcemap: false,
    // Increase chunk size warning limit if needed (default is 500kb)
    chunkSizeWarningLimit: 500,
  },
})
