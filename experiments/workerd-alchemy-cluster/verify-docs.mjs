import assert from 'node:assert/strict'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { nodes, state } from './paths.mjs'

const repo = resolve(process.argv[2])
const pkg = await import(pathToFileURL(`${repo}/node_modules/@playwright/test/index.mjs`))
const { chromium } = pkg
const evidence = join(state, 'evidence')
mkdirSync(evidence, { recursive: true })
const matrix = []
for (const { docs: port } of nodes) {
  const base = `http://127.0.0.1:${port}`
  for (const locale of ['ja', 'en']) {
    const url = `${base}/${locale}/guide/getting-started`
    for (const accept of ['text/html', 'text/x-component']) {
      const response = await fetch(url, { headers: { accept }, signal: AbortSignal.timeout(7000) })
      assert.equal(response.status, 200, url)
      assert(response.headers.get('content-type')?.includes(accept), url)
      const body = await response.text()
      assert(body.includes(`/${locale}/guide/getting-started`), url)
      if (accept === 'text/html') assert(body.includes(`lang="${locale}"`), url)
      else assert(!/^<!DOCTYPE html>/i.test(body), url)
      matrix.push({ port, locale, accept, status: response.status, contentType: response.headers.get('content-type'), cacheControl: response.headers.get('cache-control') })
    }
  }
}
const browser = await chromium.launch()
try {
  for (const { docs: port } of nodes) {
    const page = await browser.newPage({ viewport: { width: 1420, height: 900 } })
    const errors = []
    const failed = []
    const chunks = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('requestfailed', request => failed.push(request.url()))
    page.on('response', response => {
      if (new URL(response.url()).pathname.startsWith('/assets/') && response.ok()) chunks.push(response.url())
    })
    await page.goto(`http://127.0.0.1:${port}/ja/guide/getting-started`, { waitUntil: 'networkidle' })
    await page.locator('article #install').waitFor({ state: 'visible' })
    assert((await page.locator('article').innerText()).includes('npm install --save-dev @totto2727/oxlint oxlint'))
    assert(chunks.some(url => url.endsWith('.css')), `No served CSS on ${port}`)
    assert(chunks.some(url => url.endsWith('.js')), `No served JS on ${port}`)
    if (port === nodes[0].docs) await page.screenshot({ path: `${evidence}/oxlint-docs-ja.png` })
    const link = page.locator('[data-slot="sidebar-content"] a[href="/ja/rules/require-import-extension"]').first()
    const flight = page.waitForResponse(resp => new URL(resp.url()).pathname === '/ja/rules/require-import-extension' && (resp.headers()['content-type'] || '').includes('text/x-component'), { timeout: 7000 })
    await link.click()
    const response = await flight
    assert.equal(response.status(), 200)
    await page.getByRole('heading', { name: 'require-import-extension', exact: true }).waitFor({ state: 'visible' })
    assert.deepEqual(errors, [], `Page errors on ${port}`)
    assert.deepEqual(failed, [], `Failed network requests on ${port}`)
    matrix.push({ port, browser: 'chromium', servedAssetResponses: chunks.length, flightStatus: response.status(), pageErrors: errors.length })
    await page.close()
  }
} finally { await browser.close() }
const out = `${JSON.stringify(matrix, null, 2)}\n`
writeFileSync(`${evidence}/oxlint-docs-smoke.json`, out)
console.log(out)
