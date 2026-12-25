import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { challenge } from './src/config.ts'
import { apps } from './src/data/apps.ts'
import { validateChallenge } from './src/lib/validate.ts'

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url))

/** Stops the build with a readable message when the app data is wrong. */
function validateData(): Plugin {
  return {
    name: 'validate-challenge-data',
    buildStart() {
      const errors = validateChallenge(apps, readdirSync(path('./public/logos')), challenge)
      if (errors.length > 0) {
        this.error(`Invalid challenge data:\n${errors.map((e) => `  - ${e}`).join('\n')}`)
      }
    },
  }
}

export default defineConfig({
  // Must match the GitHub repository name.
  base: '/30-apps-in-30-days/',
  plugins: [validateData(), react(), tailwindcss()],
  resolve: { alias: { '@': path('./src') } },
})
