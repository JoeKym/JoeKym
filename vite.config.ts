import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

import { projects, site } from './src/data/site.ts'

// Fixed pages live here; case-study URLs come from the project data.
const staticPaths = ['/', '/work', '/about', '/contact', '/support', '/privacy', '/terms']

const escapeXml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char] ?? char)

function renderSitemap() {
  const paths = [...staticPaths, ...projects.map((project) => `/work/${project.slug}`)]
  const urls = paths.map((path) => `  <url><loc>${escapeXml(`${site.url}${path}`)}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

function renderRobots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`
}

function siteFiles(): Plugin {
  return {
    name: 'portfolio-site-files',
    configureServer(server) {
      server.middlewares.use('/sitemap.xml', (_request, response) => {
        response.setHeader('Content-Type', 'application/xml; charset=utf-8')
        response.end(renderSitemap())
      })
      server.middlewares.use('/robots.txt', (_request, response) => {
        response.setHeader('Content-Type', 'text/plain; charset=utf-8')
        response.end(renderRobots())
      })
    },
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', site.url)
    },
    generateBundle() {
      if (this.environment.name !== 'client') return
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap() })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: renderRobots() })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare(), siteFiles()],
  server: { port: 5173, strictPort: false },
})
