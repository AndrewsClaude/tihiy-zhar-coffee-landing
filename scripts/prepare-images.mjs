/**
 * Подготовка изображений для сайта «Тихий жар».
 *
 * Из исходного фото упаковки и референс-макетов каталога вырезаются
 * самостоятельные фотографии продуктов и атмосферные кадры.
 *
 * В сгенерированных макетах на упаковках оставался битый текст, поэтому:
 *   • у пяти позиций крупная этикетка заменяется чистой этикеткой бренда;
 *   • мелкий текст в нижней части пакета мягко расфокусируется;
 *   • с трёх чашек-реквизита убирается логотип (перенос чистого фрагмента керамики).
 *
 * Запуск: npm run prepare:images
 */
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const outDir = path.join(root, 'src', 'assets', 'images')
const productDir = path.join(outDir, 'products')

const files = await readdir(root)
const find = (part) => {
  const file = files.find(
    (name) => name.includes(part) && name.toLowerCase().endsWith('.png'),
  )
  if (!file) throw new Error(`Не найден исходник: ${part}`)
  return path.join(root, file)
}

const sourceBag = find('Пакет кофе')
const sourceCatalog = find('вкус и аромат')

await mkdir(productDir, { recursive: true })

/* ------------------------------------------------------------------ */
/* 1. Главное фото упаковки и детали для секций «О бренде» и «Hero»    */
/* ------------------------------------------------------------------ */
const bag = sharp(sourceBag).rotate()

await bag
  .clone()
  .resize({ width: 1040, withoutEnlargement: true })
  .webp({ quality: 88, effort: 5 })
  .toFile(path.join(outDir, 'hero-bag.webp'))

await bag
  .clone()
  .extract({ left: 250, top: 330, width: 760, height: 860 })
  .resize({ width: 900 })
  .webp({ quality: 86, effort: 5 })
  .toFile(path.join(outDir, 'brand-detail.webp'))

/* ------------------------------------------------------------------ */
/* 2. Атмосферные кадры из референс-макетов                            */
/* ------------------------------------------------------------------ */
const catalog = sharp(sourceCatalog)

// Чашка кофе с латте-артом (верхняя часть макета)
await catalog
  .clone()
  .extract({ left: 795, top: 0, width: 350, height: 192 })
  .resize({ width: 700 })
  .modulate({ saturation: 1.03 })
  .webp({ quality: 86, effort: 5 })
  .toFile(path.join(outDir, 'cup.webp'))

// Тёмный фон с кофе для блока оптового сотрудничества
await catalog
  .clone()
  .extract({ left: 690, top: 0, width: 846, height: 192 })
  .resize({ width: 1400 })
  .modulate({ brightness: 0.92 })
  .webp({ quality: 80, effort: 5 })
  .toFile(path.join(outDir, 'wholesale-bg.webp'))

/* ------------------------------------------------------------------ */
/* 3. Чистые этикетки, убирающие битый текст с упаковок                */
/* ------------------------------------------------------------------ */
const labelBoxes = {
  brazil: { x: 181, y: 146, w: 124, h: 222, name: 'Бразилия' },
  guatemala: { x: 195, y: 176, w: 104, h: 192, name: 'Гватемала' },
  indonesia: { x: 180, y: 168, w: 98, h: 199, name: 'Индонезия' },
  kenya: { x: 177, y: 180, w: 97, h: 188, name: 'Кения' },
  vanilla: { x: 170, y: 173, w: 104, h: 194, name: 'Ванильный кофе' },
}

/**
 * Чашка-реквизит с логотипом (Бразилия): поверх логотипа растягивается узкая
 * полоса чистой керамики из той же чашки — сохраняется вертикальный свет.
 */
const cupPatches = {
  brazil: { x: 350, y: 298, w: 44, h: 46, sx: 394, sw: 6 },
}

/**
 * Чашки с логотипом у края кадра (Кения, Фильтр) переводятся в мягкий
 * расфокус: логотип перестаёт читаться, а кадр выглядит как съёмка с малой ГРИП.
 */
const softRegions = {
  kenya: { x: 366, y: 236, w: 114, h: 164 },
  filter: { x: 306, y: 306, w: 174, h: 94 },
}

/** Плавное расфокус-затухание к правому краю кадра (без видимых границ). */
const softEdges = {
  filter: { from: 300, to: 340 },
}

function escapeXml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function splitName(name) {
  if (name.length <= 11) return [name]
  const words = name.split(' ')
  if (words.length < 2) return [name]
  return [words[0], words.slice(1).join(' ')]
}

function labelSvg({ x, y, w, h, name }) {
  const cx = x + w / 2
  const bean = h * 0.092
  const beanCy = y + h * 0.115
  const brandFont = +(w * 0.061).toFixed(2)
  const brandY = y + h * 0.212
  const ruleY = y + h * 0.245
  const nameFont = +(w * 0.098).toFixed(2)
  const lines = splitName(name)
  const lineGap = nameFont * 1.1
  const nameStart = y + h * (lines.length > 1 ? 0.4 : 0.375)
  const bottomRuleY = y + h * 0.72

  const nameText = lines
    .map(
      (line, index) =>
        `<text x="${cx}" y="${(nameStart + index * lineGap).toFixed(2)}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${nameFont}" fill="#3E2A1D">${escapeXml(line)}</text>`,
    )
    .join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="400">
  <defs>
    <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FCF6EC"/>
      <stop offset="0.62" stop-color="#F4E9D9"/>
      <stop offset="1" stop-color="#E8DAC5"/>
    </linearGradient>
    <linearGradient id="paperShade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#7A5535" stop-opacity="0.16"/>
      <stop offset="0.13" stop-color="#7A5535" stop-opacity="0"/>
      <stop offset="0.87" stop-color="#7A5535" stop-opacity="0"/>
      <stop offset="1" stop-color="#7A5535" stop-opacity="0.2"/>
    </linearGradient>
  </defs>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3.5" fill="url(#paper)"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3.5" fill="url(#paperShade)"/>
  <rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="2" fill="none" stroke="#56382A" stroke-opacity="0.16" stroke-width="0.6"/>
  <g transform="translate(${(cx - bean / 2).toFixed(2)} ${(beanCy - bean / 2).toFixed(2)}) scale(${(bean / 48).toFixed(4)})" fill="none" stroke="#56382A" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.82">
    <ellipse cx="17.2" cy="22" rx="7" ry="11.5" transform="rotate(-20 17.2 22)"/>
    <path d="M16.6 11.9c-2.5 3.3-2.9 6-1.8 8.5 1.1 2.6.9 5.2-1 7.9"/>
    <ellipse cx="30.2" cy="18.2" rx="6.8" ry="10.8" transform="rotate(27 30.2 18.2)"/>
    <path d="M27.8 8.8c2.3 2.8 2.9 5.5 2 8-.9 2.5-.6 5 1.2 7.6"/>
  </g>
  <text x="${cx}" y="${brandY}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${brandFont}" font-weight="bold" letter-spacing="${(brandFont * 0.15).toFixed(2)}" fill="#56382A">ТИХИЙ ЖАР</text>
  <line x1="${(cx - w * 0.24).toFixed(2)}" y1="${ruleY.toFixed(2)}" x2="${(cx + w * 0.24).toFixed(2)}" y2="${ruleY.toFixed(2)}" stroke="#56382A" stroke-opacity="0.32" stroke-width="0.6"/>
  ${nameText}
  <line x1="${(cx - w * 0.17).toFixed(2)}" y1="${bottomRuleY.toFixed(2)}" x2="${(cx + w * 0.17).toFixed(2)}" y2="${bottomRuleY.toFixed(2)}" stroke="#56382A" stroke-opacity="0.2" stroke-width="0.5"/>
</svg>`
}

/** Мягкое появление/затухание слоя — маска с размытыми краями. */
async function featheredMask(w, h, feather) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#ffffff"/></svg>`
  return sharp(Buffer.from(svg)).ensureAlpha().blur(feather).png().toBuffer()
}

/** Расфокус с горизонтальным затуханием по краю кадра. */
async function softEdge(base, { from, to }) {
  const blurred = await sharp(base).blur(12).toBuffer()
  const mask = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="400">
    <defs>
      <linearGradient id="edge" x1="${from}" y1="0" x2="${to}" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="1"/>
      </linearGradient>
    </defs>
    <rect x="${from}" y="0" width="${480 - from}" height="400" fill="url(#edge)"/>
  </svg>`
  const layer = await sharp(blurred)
    .ensureAlpha()
    .composite([{ input: Buffer.from(mask), blend: 'dest-in' }])
    .png()
    .toBuffer()
  return { input: layer, left: 0, top: 0 }
}

/** Мягкий расфокус отдельной области с плавными границами. */
async function softRegion(base, { x, y, w, h }) {
  const blurred = await sharp(base)
    .extract({ left: x, top: y, width: w, height: h })
    .blur(11)
    .toBuffer()
  const mask = await featheredMask(w, h, 18)
  const patch = await sharp(blurred)
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()
  return { input: patch, left: x, top: y }
}

/** Растягивает чистую полосу керамики на область с логотипом. */
async function healLayer(base, { x, y, w, h, sx, sw }) {
  const strip = await sharp(base)
    .extract({ left: sx, top: y, width: sw, height: h })
    .resize({ width: w, height: h, kernel: 'lanczos3' })
    .toBuffer()
  const mask = await featheredMask(w, h, 6)
  const patch = await sharp(strip)
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()
  return { input: patch, left: x, top: y }
}

/** Нижняя полоса с мягким расфокусом: скрывает мелкий битый текст на пакете. */
function bottomSoftFocusSvg(from) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="400">
  <defs>
    <linearGradient id="band" x1="0" y1="${from}" x2="0" y2="${from + 42}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="0.55" stop-color="#ffffff" stop-opacity="0.8"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="1"/>
    </linearGradient>
  </defs>
  <rect x="0" y="${from}" width="480" height="${400 - from}" fill="url(#band)"/>
</svg>`
}

async function bottomSoftFocus(base, from) {
  const blurred = await sharp(base)
    .blur(4.2)
    .ensureAlpha()
    .composite([{ input: Buffer.from(bottomSoftFocusSvg(from)), blend: 'dest-in' }])
    .png()
    .toBuffer()
  return sharp(base).composite([{ input: blurred, left: 0, top: 0 }]).toBuffer()
}

/* ------------------------------------------------------------------ */
/* 4. Двенадцать фотографий продуктов из макета каталога               */
/* ------------------------------------------------------------------ */
const colX = [41, 286, 535, 780, 1025, 1274]
const photoWidth = 222
const rows = [
  { y: 210, height: 188 },
  { y: 529, height: 175 },
]

const items = [
  'classic',
  'espresso',
  'filter',
  'decaf',
  'brazil',
  'colombia',
  'ethiopia',
  'guatemala',
  'indonesia',
  'kenya',
  'irish',
  'vanilla',
]

let index = 0
for (let row = 0; row < rows.length; row += 1) {
  for (let col = 0; col < colX.length; col += 1) {
    const slug = items[index]
    const insetX = 6
    const insetY = 6
    let image = await catalog
      .clone()
      .extract({
        left: colX[col] + insetX,
        top: rows[row].y + insetY,
        width: photoWidth - insetX * 2,
        height: rows[row].height - insetY * 2,
      })
      .resize({ width: 480, height: 400, fit: 'cover', kernel: 'lanczos3' })
      .sharpen({ sigma: 0.6, m1: 0.4, m2: 0.7 })
      .modulate({ saturation: 1.02 })
      .toBuffer()

    const label = labelBoxes[slug]
    image = await bottomSoftFocus(image, label ? 352 : 322)

    const cup = cupPatches[slug]
    if (cup) {
      const layer = await healLayer(image, cup)
      image = await sharp(image).composite([layer]).toBuffer()
    }

    const soft = softRegions[slug]
    if (soft) {
      const layer = await softRegion(image, soft)
      image = await sharp(image).composite([layer]).toBuffer()
    }

    const edge = softEdges[slug]
    if (edge) {
      const layer = await softEdge(image, edge)
      image = await sharp(image).composite([layer]).toBuffer()
    }

    if (label) {
      image = await sharp(image)
        .composite([{ input: Buffer.from(labelSvg(label)), left: 0, top: 0 }])
        .toBuffer()
    }

    await sharp(image)
      .webp({ quality: 84, effort: 5 })
      .toFile(path.join(productDir, `${slug}.webp`))

    index += 1
  }
}

console.log(
  `Готово: ${index} фотографий продуктов (с чистыми этикетками), hero, детали бренда и фоны.`,
)
