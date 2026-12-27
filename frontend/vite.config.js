import { createReadStream, readFileSync, readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Giữ tài nguyên PDF.js cùng origin với EduDrive ở cả dev và production.
// Không dùng CDN hoặc thêm các file sinh tự động vào mã nguồn.
function pdfAssets() {
  const require = createRequire(import.meta.url)
  const root = dirname(require.resolve('pdfjs-dist/package.json'))
  const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  const prefix = `pdfjs/${version}/`
  const assets = new Map([
    [prefix + 'LICENSE', join(root, 'LICENSE')],
    [prefix + 'pdf.worker.min.mjs', join(root, 'build', 'pdf.worker.min.mjs')],
  ])

  for (const dir of ['cmaps', 'standard_fonts', 'wasm', 'iccs']) {
    for (const file of readdirSync(join(root, dir), { withFileTypes: true })) {
      if (file.isFile()) {
        assets.set(prefix + `${dir}/${file.name}`, join(root, dir, file.name))
      }
    }
  }

  return {
    name: 'edudrive-pdf-assets',
    configureServer(server) {
      const base = server.config.base
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '').split('?')[0]
        if (!url.startsWith(base)) return next()
        const key = url.slice(base.length)
        const path = assets.get(key)
        if (!path) return next()

        const contentType = key.endsWith('.wasm')
          ? 'application/wasm'
          : key.endsWith('.js') || key.endsWith('.mjs')
            ? 'text/javascript; charset=utf-8'
            : 'application/octet-stream'
        res.setHeader('Content-Type', contentType)
        createReadStream(path).on('error', () => {
          res.statusCode = 500
          res.end()
        }).pipe(res)
      })
    },
    generateBundle() {
      for (const [fileName, path] of assets) {
        this.emitFile({ type: 'asset', fileName, source: readFileSync(path) })
      }
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    pdfAssets(),
  ],
})
