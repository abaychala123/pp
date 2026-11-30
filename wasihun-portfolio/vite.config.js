// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // IMPORTANT: this must match your GitHub repository name.
// // Repo "wasihun-portfolio"  ->  base: '/wasihun-portfolio/'
// // If you name the repo differently, change it here (keep both slashes).
// export default defineConfig({
//   plugins: [react()],
//   base: '/wasihun-portfolio/',
// })

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/pp/',
})

