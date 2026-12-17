// Writes a real HTML file per route (own title and description) plus 404.html for static hosts.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const meta = JSON.parse(readFileSync('src/data/meta.json', 'utf8'))
const base = readFileSync('dist/index.html', 'utf8')
const page = (title, desc) => base
  .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
  .replace(/(name="description" content=")[^"]*/, `$1${desc}`)
  .replace(/(property="og:title" content=")[^"]*/, `$1${title}`)
  .replace(/(property="og:description" content=")[^"]*/, `$1${desc}`)
for (const [path, m] of Object.entries(meta)) {
  if (path === '/') continue
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}/index.html`, page(m.title, m.description))
}
writeFileSync('dist/404.html', page('Page not found — B. Preethi', 'This page does not exist.'))
