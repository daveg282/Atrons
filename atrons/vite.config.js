import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  assetsInclude: [
    '**/*.JPG', 
    '**/*.jpg', 
    '**/*.HEIC',  
    '**/*.heic'  
  ],
  preview: {
    historyApiFallback: true, 
  },
  build: {
    outDir: 'dist',     
  },
  server: {
    host: '0.0.0.0',  
    port: 5173,      
    strictPort: true   
  }
})



