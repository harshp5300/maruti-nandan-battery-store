import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const DIRS = [
  path.resolve('public/images/products'),
  path.resolve('src/assets/images/products'),
]

const THRESHOLD = 245 // near-white cutoff
const SOFTNESS = 18 // fade edge for smoother cutout

function alphaForPixel(r, g, b) {
  const min = Math.min(r, g, b)
  const max = Math.max(r, g, b)
  // Keep colored / dark pixels fully opaque
  if (max - min > 18) return 255
  if (min < THRESHOLD - SOFTNESS) return 255
  if (min >= THRESHOLD) return 0
  // Soft edge between (THRESHOLD - SOFTNESS) and THRESHOLD
  const t = (min - (THRESHOLD - SOFTNESS)) / SOFTNESS
  return Math.round(255 * (1 - t))
}

async function removeWhiteBg(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) return null

  const image = sharp(filePath).ensureAlpha()
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true })
  const out = Buffer.from(data)

  for (let i = 0; i < out.length; i += info.channels) {
    const r = out[i]
    const g = out[i + 1]
    const b = out[i + 2]
    out[i + 3] = alphaForPixel(r, g, b)
  }

  const outPath = filePath.replace(/\.(jpe?g|png|webp)$/i, '.png')
  await sharp(out, {
    raw: {
      width: info.width,
      height: info.height,
      channels: info.channels,
    },
  })
    .png({ compressionLevel: 9 })
    .toFile(outPath)

  // Remove original jpg/jpeg if converted to png with different name
  if (path.resolve(outPath) !== path.resolve(filePath) && fs.existsSync(filePath)) {
    fs.unlinkSync(filePath)
  }

  return path.basename(outPath)
}

async function processDir(dir) {
  if (!fs.existsSync(dir)) return { converted: 0 }
  const files = fs.readdirSync(dir)
  let converted = 0
  for (const file of files) {
    const full = path.join(dir, file)
    if (!fs.statSync(full).isFile()) continue
    try {
      const result = await removeWhiteBg(full)
      if (result) {
        converted += 1
        process.stdout.write('.')
      }
    } catch (err) {
      console.warn(`\nFAIL ${file}: ${err.message}`)
    }
  }
  return { converted }
}

// Update products.js image paths jpg -> png
function updateProductImagePaths() {
  const productsPath = path.resolve('src/data/products.js')
  let text = fs.readFileSync(productsPath, 'utf8')
  text = text.replace(
    /("image":\s*"products\/[^"]+)\.(jpe?g|webp)"/gi,
    '$1.png"',
  )
  fs.writeFileSync(productsPath, text)
}

let total = 0
for (const dir of DIRS) {
  console.log(`\nProcessing ${dir}`)
  const { converted } = await processDir(dir)
  total += converted
  console.log(`\n${converted} files`)
}

updateProductImagePaths()
console.log(`\nDone. Converted ${total} images to transparent PNG.`)
