const priceFormatter = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 0,
})

/** 1490 → «1 490 ₽» */
export function formatPrice(value: number): string {
  return `${priceFormatter.format(value)} ₽`
}

/** Склонение: 1 позиция, 2 позиции, 5 позиций */
export function plural(
  value: number,
  one: string,
  few: string,
  many: string,
): string {
  const mod10 = value % 10
  const mod100 = value % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few
  return many
}
