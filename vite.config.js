import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base:"react-class-project", //repo name
  server: {
    port: 31053
  }
})
