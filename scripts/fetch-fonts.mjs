/**
 * Локальное подключение вариативных шрифтов (Cormorant Garamond + Manrope).
 * Скачивает только кириллические и латинские woff2-файлы.
 * Запуск: node scripts/fetch-fonts.mjs
 */
import fs from 'node:fs/promises'
import path from 'node:path'

const cssUrl =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500..700&family=Manrope:wght@400..700&display=swap'

const res = await fetch(cssUrl, {
  headers: {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
  },
})
if (!res.ok) throw new Error(`Не удалось получить CSS шрифтов: ${res.status}`)
const css = await res.text()

const outDir = path.join(process.cwd(), 'src', 'assets', 'fonts')
await fs.mkdir(outDir, { recursive: true })

const blocks = css.split('/*').slice(1)
const faces = []

for (const block of blocks) {
  const subset = block.slice(0, block.indexOf('*/')).trim()
  if (subset !== 'cyrillic' && subset !== 'latin') continue
  const body = block.slice(block.indexOf('*/') + 2)
  const family = /font-family: '([^']+)'/.exec(body)?.[1]
  const weight = /font-weight: ([\d ]+)/.exec(body)?.[1]?.trim()
  const url = /url\((https:[^)]+\.woff2)\)/.exec(body)?.[1]
  if (!family || !weight || !url) continue

  const slug = family.toLowerCase().replaceAll(' ', '-')
  const fileName = `${slug}-${subset}.woff2`
  const fileRes = await fetch(url)
  if (!fileRes.ok) throw new Error(`Не удалось скачать ${url}`)
  const buffer = Buffer.from(await fileRes.arrayBuffer())
  await fs.writeFile(path.join(outDir, fileName), buffer)
  faces.push({ family, weight, subset, fileName })
}

const localCss = faces
  .map(
    ({ family, weight, subset, fileName }) => `/* ${family} · ${subset} */
@font-face {
  font-family: '${family}';
  font-style: normal;
  font-weight: ${weight};
  font-display: swap;
  src: url('./${fileName}') format('woff2');
}`,
  )
  .join('\n\n')

await fs.writeFile(path.join(outDir, 'fonts.css'), `${localCss}\n`)
console.log(`Скачано ${faces.length} файлов шрифтов в src/assets/fonts`)
