import { defineConfig } from 'vite'
import { cloudflare } from '@cloudflare/vite-plugin'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(async () => {
  const onVercel = process.env.VERCEL === '1'

  return {
    resolve: { tsconfigPaths: true },
    define: { 'import.meta.env.VITE_CAMPUS_TEST': JSON.stringify(onVercel) },
    plugins: [
      !onVercel && cloudflare({ viteEnvironment: { name: 'ssr' } }),
      tailwindcss(),
      tanstackStart(),
      onVercel && (await import('nitro/vite')).nitro(),
      viteReact(),
    ],
  }
})
