import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT FOR GITHUB PAGES:
// If your repo is named "automation-robotics-portfolio" and is hosted at
//   https://YOUR-USERNAME.github.io/automation-robotics-portfolio/
// set base to '/automation-robotics-portfolio/'
// If you use a USER site (repo named YOUR-USERNAME.github.io) set base to '/'
export default defineConfig({
  plugins: [react()],
  base: '/automation-robotics-portfolio/',
})
