import fs from 'fs'
import fsp from 'fs/promises'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import sharp from 'sharp'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT = path.resolve(__dirname, '..')

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\.\/\+]/g, '-')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

async function exists(p) {
  try { await fsp.access(p); return true } catch { return false }
}

async function ensureDir(p) {
  await fsp.mkdir(p, { recursive: true })
}

async function downloadToBuffer(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
  const ab = await res.arrayBuffer()
  return Buffer.from(ab)
}

async function convertToWebpBuffer(buf) {
  return sharp(buf).webp({ quality: 82 }).toBuffer()
}

async function convertFileToWebp(srcPath, destWebp) {
  await sharp(srcPath).webp({ quality: 82 }).toFile(destWebp)
}

const productsModuleUrl = pathToFileURL(path.resolve(ROOT, 'src', 'data', 'products.js')).href
const { PRODUCTS } = await import(productsModuleUrl)

let stats = { convertedFromLocal: 0, downloaded: 0, skippedExisting: 0, failed: 0 }

for (const p of PRODUCTS) {
  try {
    const cat = slugify(p.category)
    const name = slugify(p.name)
    const dir = path.join(ROOT, 'public', 'products', cat)
    await ensureDir(dir)
    const destWebp = path.join(dir, `${name}.webp`)

    if (await exists(destWebp)) {
      stats.skippedExisting++
      continue
    }

    // Prefer existing local JPG/PNG if present
    const candidates = [
      path.join(dir, `${name}.jpg`),
      path.join(dir, `${name}.jpeg`),
      path.join(dir, `${name}.png`),
    ]

    let converted = false
    for (const c of candidates) {
      if (await exists(c)) {
        await convertFileToWebp(c, destWebp)
        stats.convertedFromLocal++
        converted = true
        break
      }
    }

    if (converted) continue

    // Else try downloading from remote product.image
    if (p.image && /^https?:/i.test(p.image)) {
      try {
        const buf = await downloadToBuffer(p.image)
        const out = await convertToWebpBuffer(buf)
        await fsp.writeFile(destWebp, out)
        stats.downloaded++
        continue
      } catch (e) {
        stats.failed++
        console.warn(`[warn] download-failed for ${p.name}: ${e.message}`)
        continue
      }
    }

    // If we reach here, we could not generate
    stats.failed++
    console.warn(`[warn] no source for ${p.name}`)
  } catch (e) {
    stats.failed++
    console.warn(`[warn] failed for ${p?.name ?? 'unknown'}: ${e.message}`)
  }
}

console.log(`\nImage conversion summary:`)
console.log(`- existing .webp: ${stats.skippedExisting}`)
console.log(`- converted from local jpg/png: ${stats.convertedFromLocal}`)
console.log(`- downloaded and converted: ${stats.downloaded}`)
console.log(`- failed: ${stats.failed}`)
