import { defineConfig, loadEnv, type PreviewServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import { serveIdentity } from './api/identity'

function localIdentity(server: ViteDevServer | PreviewServer) {
  const { mode, envDir } = server.config
  const { PERSONNEL_BIRTH_DATE } = loadEnv(mode,envDir,'PERSONNEL_BIRTH_DATE')
  server.middlewares.use('/api/identity',(request,response) => {
    serveIdentity(request,response,PERSONNEL_BIRTH_DATE)
  })
}

export default defineConfig({
  build: {
    rollupOptions: { input: ['index.html', 'telegram-received.html'] },
  },
  plugins: [react(), {
    name: 'local-personnel-identity',
    configureServer: localIdentity,
    configurePreviewServer: localIdentity,
  }],
})
