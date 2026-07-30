import { defineConfig, loadEnv } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'url'
import path from 'path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [tailwindcss(), react(), babel({ presets: [reactCompilerPreset()] })],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      proxy: {
        '/api/pokemon-tcg': {
          target: 'https://api.pokemontcg.io/v2',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/api\/pokemon-tcg/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              const apiKey = env.VITE_POKEMON_TCG_API_KEY || ''
              if (apiKey) {
                proxyReq.setHeader('X-Api-Key', apiKey)
              }
            })
          },
        },
      },
    },
  }
})
