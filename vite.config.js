import { defineConfig } from 'vite'
<<<<<<< HEAD
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
=======
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
>>>>>>> 7fb16689e09b0bd3312f9e84ace0845722992a6f

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
})
