import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { pages } from './src/data/projects.js'

// Writes one HTML file per page (dist/homepage/index.html, dist/project1/index.html, ...)
// plus 404.html, so opening or refreshing any page's address works on any static host.
function pageFiles() {
  let outDir
  return {
    name: 'page-files',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const html = await readFile(path.join(outDir, 'index.html'), 'utf8')
      for (const page of pages) {
        const dir = path.join(outDir, page.path)
        await mkdir(dir, { recursive: true })
        await writeFile(path.join(dir, 'index.html'), html.replace(/<title>.*<\/title>/, `<title>${page.title}</title>`))
      }
      await writeFile(path.join(outDir, '404.html'), html)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageFiles()],
})
