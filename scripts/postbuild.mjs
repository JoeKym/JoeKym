// Strips files the Sites uploader refuses (hidden files and source maps)
// from the build output, so `deploy.json` can point straight at dist/.
// It also copies the Worker into the client output as Pages' advanced-mode
// entrypoint, so Cloudflare Pages can serve the SPA and its API together.
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') || name.endsWith('.map')) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

const root = fileURLToPath(new URL('../dist', import.meta.url))
clean(root)

const workerSource = join(root, 'portfolio', 'index.js')
const pagesWorker = join(root, 'client', '_worker.js')
mkdirSync(dirname(pagesWorker), { recursive: true })
writeFileSync(
  pagesWorker,
  readFileSync(workerSource, 'utf8').replace(/\n\/\/# sourceMappingURL=.*\s*$/, '\n'),
)
