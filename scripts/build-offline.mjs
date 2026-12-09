import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

// Each module is embedded exactly once. Native import maps resolve the rewritten
// bare specifiers even when the importing module is itself a data URL.
const source = new URL('../dist/', import.meta.url)
const modules = new Map()
const localImport = /((?:from|import)\s*['"])\.\/([a-z-]+\.mjs)(['"])/g
const specifier = filename => `odv/${filename}`
const inlineAsset = (type, content) => 'data:' + type + ';base64,' + Buffer.from(content).toString('base64')

async function collectModule(filename) {
  if (modules.has(filename)) return
  const original = await readFile(new URL(filename, source), 'utf8')
  const rewritten = original.replace(localImport, (_, prefix, dependency, suffix) => prefix + specifier(dependency) + suffix)
  modules.set(filename, inlineAsset('text/javascript', rewritten))
  for (const [, , dependency] of original.matchAll(localImport)) await collectModule(dependency)
}

const [html, css, icon] = await Promise.all([
  readFile(new URL('index.html', source), 'utf8'),
  readFile(new URL('styles.css', source), 'utf8'),
  readFile(new URL('icon.svg', source)),
  collectModule('app.mjs'),
])
const map = JSON.stringify({imports:Object.fromEntries([...modules].map(([filename,url])=>[specifier(filename),url]))})
const standalone = html
  .replaceAll('/icon.svg', inlineAsset('image/svg+xml', icon))
  .replace('<link rel="stylesheet" href="/styles.css">', '<style>\n' + css + '\n</style>')
  .replace('<script type="module" src="/app.mjs"></script>', () => `<script type="importmap">${map}</script>\n<script type="module">import '${specifier('app.mjs')}';</script>`)

const output = resolve(process.argv[2] ?? 'out/open-draw-vault.html')
await mkdir(dirname(output), { recursive: true })
await writeFile(output, standalone)
process.stdout.write(`${output} · ${modules.size} módulos únicos\n`)
