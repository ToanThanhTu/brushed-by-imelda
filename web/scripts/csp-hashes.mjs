/**
 * Runs after every `next build`.
 *
 * The App Router writes its page data as inline <script> tags, and a static export cannot use
 * per-request nonces, so the Content-Security-Policy header in public/_headers has to allow
 * 'unsafe-inline'. This adds a second, stricter policy to each page as a <meta> tag, listing the
 * SHA-256 hash of every inline script on that page. Browsers enforce both policies, so only
 * those exact scripts can run: an injected inline script fails the meta policy.
 *
 * JSON-LD blocks are data, not code, so they need no hash. Keep the allowed hosts in step with
 * script-src in public/_headers.
 */
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT_DIR = fileURLToPath(new URL('../out', import.meta.url))
const EXTRA_SCRIPT_SOURCES = ["'self'", 'https://static.cloudflareinsights.com']

// Inline scripts only: no src attribute. The browser hashes the raw text between the tags.
const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g
const DATA_SCRIPT = /\stype="application\/(?:ld\+)?json"/

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return htmlFiles(path)
    return entry.name.endsWith('.html') ? [path] : []
  })
}

let pages = 0
for (const file of htmlFiles(OUT_DIR)) {
  const html = readFileSync(file, 'utf8')
  if (html.includes('http-equiv="Content-Security-Policy"')) {
    throw new Error(`${file} already has a CSP meta tag: was this script run twice?`)
  }

  const hashes = new Set()
  for (const [, attributes, body] of html.matchAll(INLINE_SCRIPT)) {
    if (DATA_SCRIPT.test(attributes)) continue
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`)
  }

  // A meta policy only covers what comes after it, so it goes first in <head>.
  const policy = ['script-src', ...EXTRA_SCRIPT_SOURCES, ...hashes].join(' ')
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}"/>`
  if (!html.includes('<head>')) throw new Error(`${file} has no <head> to add the CSP to`)
  writeFileSync(file, html.replace('<head>', `<head>${meta}`))
  pages += 1
}

console.log(`CSP: hashed inline scripts on ${pages} pages`)
