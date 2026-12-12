import sharp from 'sharp'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const dir = 'src/assets/images/products'
const files = fs.readdirSync(dir).sort()
const tiles = []
for (let i = 0; i < files.length; i += 1) {
  const buf = await sharp(path.join(dir, files[i])).resize(240, 200).toBuffer()
  tiles.push({ input: buf, left: (i % 6) * 240, top: Math.floor(i / 6) * 200 })
}
const out = path.join(os.tmpdir(), 'coffee-contact.jpg')
await sharp({ create: { width: 1440, height: 400, channels: 3, background: '#ffffff' } })
  .composite(tiles)
  .jpeg({ quality: 88 })
  .toFile(out)
console.log(out)
console.log(files.join(', '))
