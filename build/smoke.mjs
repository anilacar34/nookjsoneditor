// Really starts a packaged nookjson: the window has to load, a document has to
// be saved, and it has to still be there after a restart.
//   node build/smoke.mjs <path to the program>
import { spawn, execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const program = path.resolve(process.argv[2])
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'nookjson-smoke-'))
const port = 47700
const debugPort = 47701
const api = `http://127.0.0.1:${port}/api/documents`
const sleep = (ms) => new Promise((done) => setTimeout(done, ms))

async function waitFor(what, check) {
  for (const end = Date.now() + 90_000; Date.now() < end; await sleep(500)) {
    const value = await check().catch(() => null)
    if (value) return value
  }
  throw new Error(`timed out waiting for ${what}`)
}

/** Runs an expression in the app's own window. */
function evaluate(page, expression) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(page.webSocketDebuggerUrl)
    socket.onopen = () =>
      socket.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression, returnByValue: true } }))
    socket.onmessage = ({ data }) => {
      socket.close()
      resolve(JSON.parse(data).result?.result?.value)
    }
    socket.onerror = () => reject(new Error('cannot reach the window'))
  })
}

async function run(step) {
  const args = [`--remote-debugging-port=${debugPort}`, `--user-data-dir=${path.join(dir, 'profile')}`]
  // Build machines have no sandbox helper set up for a program that is not installed.
  if (process.platform === 'linux') args.push('--no-sandbox')
  const child = spawn(program, args, {
    env: { ...process.env, DB_PATH: path.join(dir, 'db.sqlite'), NOOKJSON_PORT: String(port) },
    stdio: 'inherit',
    detached: process.platform !== 'win32',
  })
  const exited = new Promise((done) => child.once('exit', done))
  try {
    await waitFor('the server', async () => (await fetch(api)).ok)
    const page = await waitFor('the window', async () => {
      const pages = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json()
      return pages.find((p) => p.type === 'page' && p.url.startsWith(`http://127.0.0.1:${port}/`))
    })
    await step(page)
  } finally {
    if (process.platform === 'win32') execFileSync('taskkill', ['/pid', String(child.pid), '/T', '/F'])
    else process.kill(-child.pid, 'SIGTERM')
    await Promise.race([exited, sleep(10_000)])
    await sleep(1000)
  }
}

const content = '{"smoke": true}'
let id
await run(async (page) => {
  const { version } = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  await waitFor('the version in the settings menu', () =>
    evaluate(page, `document.getElementById('app-version')?.textContent === 'nookjson ${version}'`))
  await waitFor('the editor', () => evaluate(page, `!!document.querySelector('.jse-main')`))
  const saved = await fetch(api, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'smoke-test', content, tags: ['ci'] }),
  })
  if (saved.status !== 201) throw new Error(`saving failed: ${saved.status} ${await saved.text()}`)
  id = (await saved.json()).id
})
await run(async (page) => {
  const doc = await (await fetch(`${api}/${id}`)).json()
  if (doc.content !== content || doc.tags?.[0] !== 'ci') throw new Error(`not kept: ${JSON.stringify(doc)}`)
  await waitFor('the document in the sidebar', () => evaluate(page, `document.body.innerText.includes('smoke-test')`))
})
fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 })
console.log('OK: the window opened, the document was saved and is still there after a restart')
process.exit(0)
