import { defineConfig } from 'astro/config'
import vercel from '@astrojs/vercel'
import react from '@astrojs/react'
import vue from '@astrojs/vue'
import svelte from '@astrojs/svelte'
import icon from 'astro-icon'

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: vercel(),
  integrations: [react(), vue(), svelte(), icon()],
  vite: {
    ssr: {
      // Some @react-aria packages ship ESM in .js files without "type": "module",
      // which Vercel's Node runtime loads as CommonJS. Bundle them instead.
      noExternal: [
        /^@nextui-org\//,
        /^@react-aria\//,
        /^@react-stately\//,
        /^react-(aria|stately)$/,
        'framer-motion'
      ]
    }
  }
})
