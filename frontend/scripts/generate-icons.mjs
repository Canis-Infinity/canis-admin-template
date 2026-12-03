import sharp from "sharp"
import { fileURLToPath } from "node:url"
import { readFile, writeFile } from "node:fs/promises"
const source = new URL("../public/icons/brand.svg", import.meta.url)
const svg = await readFile(source)
for (const size of [192, 512])
  await sharp(svg)
    .resize(size, size)
    .png()
    .toFile(
      fileURLToPath(
        new URL(`../public/icons/icon-${size}.png`, import.meta.url)
      )
    )
const maskable = Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="#2563eb"/><g fill="#fff"><rect x="156" y="156" width="80" height="200" rx="16"/><rect x="260" y="156" width="96" height="88" rx="16"/><rect x="260" y="268" width="96" height="88" rx="16" opacity=".7"/></g></svg>'
)
await writeFile(
  new URL("../public/icons/maskable-512.png", import.meta.url),
  await sharp(maskable).png().toBuffer()
)
await writeFile(
  new URL("../src/app/apple-icon.png", import.meta.url),
  await sharp(svg).resize(180, 180).png().toBuffer()
)
const images = await Promise.all(
  [16, 32, 48].map((size) => sharp(svg).resize(size, size).png().toBuffer())
)
const header = Buffer.alloc(6 + 16 * images.length)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(images.length, 4)
let offset = header.length
images.forEach((buffer, index) => {
  const entry = 6 + index * 16
  header[entry] = [16, 32, 48][index]
  header[entry + 1] = header[entry]
  header.writeUInt16LE(1, entry + 4)
  header.writeUInt16LE(32, entry + 6)
  header.writeUInt32LE(buffer.length, entry + 8)
  header.writeUInt32LE(offset, entry + 12)
  offset += buffer.length
})
await writeFile(
  new URL("../src/app/favicon.ico", import.meta.url),
  Buffer.concat([header, ...images])
)
