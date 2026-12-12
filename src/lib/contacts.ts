import { contacts } from '../config/site'

/** Телефон в виде, пригодном для ссылки tel:. */
export const phoneHref = contacts.phone.replace(/[^\d+]/g, '')

/** Заполненные ссылки на соцсети — общий источник для контактов и футера. */
export const activeSocials = contacts.socials.filter((item) => item.href.trim().length > 0)

/** Есть ли хотя бы один прямой канал связи. */
export const hasDirectContacts = contacts.phone.length > 0 || activeSocials.length > 0
