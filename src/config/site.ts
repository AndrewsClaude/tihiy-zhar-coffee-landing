import heroBag from '../assets/images/hero-bag.webp'
import brandDetail from '../assets/images/brand-detail.webp'
import cupShot from '../assets/images/cup.webp'
import wholesaleBg from '../assets/images/wholesale-bg.webp'
import classic from '../assets/images/products/classic.webp'
import espresso from '../assets/images/products/espresso.webp'
import filter from '../assets/images/products/filter.webp'
import decaf from '../assets/images/products/decaf.webp'
import brazil from '../assets/images/products/brazil.webp'
import colombia from '../assets/images/products/colombia.webp'
import ethiopia from '../assets/images/products/ethiopia.webp'
import guatemala from '../assets/images/products/guatemala.webp'
import indonesia from '../assets/images/products/indonesia.webp'
import kenya from '../assets/images/products/kenya.webp'
import irish from '../assets/images/products/irish.webp'
import vanilla from '../assets/images/products/vanilla.webp'

/* ------------------------------------------------------------------ */
/*  Бренд и контакты                                                    */
/*  Контактные данные вымышлены / не заданы. Замените пустые строки.    */
/* ------------------------------------------------------------------ */
export const brand = {
  name: 'Тихий жар',
  tagline: 'Кофейня и собственное производство кофе',
}

/** Соцсети бренда: id совпадает с названием иконки в ui/Icon. */
export interface SocialLink {
  id: 'telegram' | 'vk'
  label: string
  href: string
}

export const contacts = {
  /** TODO: укажите реальный номер, например «+7 (999) 123-45-67» */
  phone: '',
  /** TODO: ссылки на профили. Пустое значение показывается как «уточняется». */
  socials: <SocialLink[]>[
    { id: 'telegram', label: 'Telegram', href: '' },
    { id: 'vk', label: 'ВКонтакте', href: '' },
  ],
  address: 'г. Москва, ул. Кофейная, д. 1',
  addressNote: 'Адрес и схема в демонстрационном проекте условные',
  hours: 'Ежедневно с 10:00 до 21:00',
  /** Показывается в контактах, пока не заданы телефон и соцсети. */
  demoNote:
    'Телефон и ссылки на социальные сети не заполнены в демонстрационной версии — их можно добавить в src/config/site.ts.',
}

export const navigation = [
  { label: 'Главная', href: '#top' },
  { label: 'Ассортимент', href: '#catalog' },
  { label: 'О производстве', href: '#about' },
  { label: 'Доставка', href: '#delivery' },
  { label: 'Опт', href: '#wholesale' },
  { label: 'Контакты', href: '#contacts' },
]

/* ------------------------------------------------------------------ */
/*  Изображения                                                         */
/* ------------------------------------------------------------------ */
export const images = {
  heroBag,
  brandDetail,
  cupShot,
  wholesaleBg,
}

/* ------------------------------------------------------------------ */
/*  Ассортимент                                                         */
/* ------------------------------------------------------------------ */
export type PackageId = '250' | '500' | '1000'
export type FilterId = 'all' | 'espresso' | 'filter' | 'decaf' | 'flavored'

export interface ProductPackage {
  id: PackageId
  label: string
  grams: number
  price: number
}

export interface Product {
  id: string
  name: string
  profile: string
  badge: string
  filters: FilterId[]
  brewing: string[]
  image: string
  packages: ProductPackage[]
}

const pkg = (p250: number, p500: number, p1000: number): ProductPackage[] => [
  { id: '250', label: '250 г', grams: 250, price: p250 },
  { id: '500', label: '500 г', grams: 500, price: p500 },
  { id: '1000', label: '1 кг', grams: 1000, price: p1000 },
]

export const products: Product[] = [
  {
    id: 'classic',
    name: 'Классический бленд',
    profile:
      'Сбалансированный вкус с мягкими шоколадными и ореховыми нотами.',
    badge: 'Универсальный',
    filters: ['espresso'],
    brewing: ['Кофемашина', 'Гейзерная кофеварка', 'Турка'],
    image: classic,
    packages: pkg(790, 1490, 2790),
  },
  {
    id: 'espresso',
    name: 'Эспрессо-смесь',
    profile:
      'Насыщенный вкус с плотным телом, подходит для крепкого кофе и напитков с молоком.',
    badge: 'Для эспрессо',
    filters: ['espresso'],
    brewing: ['Эспрессо-машина', 'Автоматическая кофемашина'],
    image: espresso,
    packages: pkg(850, 1590, 2990),
  },
  {
    id: 'filter',
    name: 'Фильтр-кофе',
    profile:
      'Более лёгкий профиль с фруктовыми оттенками для альтернативных способов приготовления.',
    badge: 'Для фильтра',
    filters: ['filter'],
    brewing: ['V60', 'Пуровер', 'Капельная кофеварка'],
    image: filter,
    packages: pkg(890, 1690, 3190),
  },
  {
    id: 'decaf',
    name: 'Декаф',
    profile:
      'Кофе без кофеина с мягким вкусом — для тех, кто хочет наслаждаться кофе без обычного содержания кофеина.',
    badge: 'Без кофеина',
    filters: ['decaf'],
    brewing: ['Кофемашина', 'Френч-пресс', 'Турка'],
    image: decaf,
    packages: pkg(990, 1890, 3590),
  },
  {
    id: 'brazil',
    name: 'Бразилия',
    profile: 'Мягкий профиль с шоколадными и ореховыми нотами.',
    badge: 'Для эспрессо',
    filters: ['espresso'],
    brewing: ['Эспрессо', 'Гейзерная кофеварка', 'Турка'],
    image: brazil,
    packages: pkg(890, 1690, 3190),
  },
  {
    id: 'colombia',
    name: 'Колумбия',
    profile:
      'Сбалансированный профиль с карамельными и лёгкими фруктовыми оттенками.',
    badge: 'Универсальный',
    filters: ['filter', 'espresso'],
    brewing: ['Фильтр', 'Пуровер', 'Кофемашина'],
    image: colombia,
    packages: pkg(990, 1890, 3590),
  },
  {
    id: 'ethiopia',
    name: 'Эфиопия',
    profile: 'Выразительный аромат с цветочными и ягодными оттенками.',
    badge: 'Для фильтра',
    filters: ['filter'],
    brewing: ['V60', 'Пуровер', 'Френч-пресс'],
    image: ethiopia,
    packages: pkg(1090, 2090, 3990),
  },
  {
    id: 'guatemala',
    name: 'Гватемала',
    profile: 'Яркий вкус с шоколадными и пряными нотами.',
    badge: 'Универсальный',
    filters: ['filter', 'espresso'],
    brewing: ['Фильтр', 'Эспрессо', 'Френч-пресс'],
    image: guatemala,
    packages: pkg(990, 1890, 3590),
  },
  {
    id: 'indonesia',
    name: 'Индонезия',
    profile: 'Насыщенный профиль с пряными и древесными оттенками.',
    badge: 'Для эспрессо',
    filters: ['espresso'],
    brewing: ['Эспрессо', 'Френч-пресс', 'Турка'],
    image: indonesia,
    packages: pkg(950, 1790, 3390),
  },
  {
    id: 'kenya',
    name: 'Кения',
    profile: 'Яркий профиль с ягодными и цитрусовыми оттенками.',
    badge: 'Для фильтра',
    filters: ['filter'],
    brewing: ['Фильтр', 'Пуровер', 'Френч-пресс'],
    image: kenya,
    packages: pkg(1150, 2190, 4190),
  },
  {
    id: 'irish',
    name: 'Ирландский крем',
    profile: 'Ароматизированный кофе с мягким сливочным ароматическим профилем.',
    badge: 'С ароматом',
    filters: ['flavored'],
    brewing: ['Капельная кофеварка', 'Френч-пресс', 'Кофемашина'],
    image: irish,
    packages: pkg(890, 1690, 3190),
  },
  {
    id: 'vanilla',
    name: 'Ванильный кофе',
    profile:
      'Кофе с мягким ароматом ванили — для тех, кто предпочитает более нежный кофейный вкус.',
    badge: 'С ароматом',
    filters: ['flavored'],
    brewing: ['Кофемашина', 'Френч-пресс', 'Турка'],
    image: vanilla,
    packages: pkg(890, 1690, 3190),
  },
]

export const catalogFilters: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'Все позиции' },
  { id: 'espresso', label: 'Для эспрессо' },
  { id: 'filter', label: 'Для фильтра' },
  { id: 'decaf', label: 'Без кофеина' },
  { id: 'flavored', label: 'С ароматом' },
]

export const catalogNotes = {
  grind: 'Весь кофе — зерновой. Помол уточняется при заказе.',
  help: 'Не знаете, какой кофе выбрать? Расскажем об ассортименте и поможем определиться.',
}

/* ------------------------------------------------------------------ */
/*  Форматы упаковки и способы приготовления                            */
/* ------------------------------------------------------------------ */
export interface PackFormat {
  id: PackageId
  weight: string
  title: string
  description: string
  note: string
}

export const packFormats: PackFormat[] = [
  {
    id: '250',
    weight: '250 г',
    title: 'Знакомство',
    description: 'Попробовать новый сорт или познакомиться с брендом.',
    note: 'Небольшая упаковка на несколько чашек.',
  },
  {
    id: '500',
    weight: '500 г',
    title: 'На каждый день',
    description: 'Удобный формат для регулярного приготовления дома.',
    note: 'Золотая середина для домашней кухни.',
  },
  {
    id: '1000',
    weight: '1 кг',
    title: 'Для запаса и заведений',
    description: 'Для активных любителей кофе и небольших заведений.',
    note: 'Большой формат для частых приготовлений.',
  },
]

export interface BrewMethod {
  id:
    | 'espresso-machine'
    | 'auto-machine'
    | 'cezve'
    | 'french-press'
    | 'pour-over'
    | 'moka'
  name: string
  caption: string
}

export const brewMethods: BrewMethod[] = [
  {
    id: 'espresso-machine',
    name: 'Эспрессо-машина',
    caption: 'Плотный эспрессо и напитки с молоком',
  },
  {
    id: 'auto-machine',
    name: 'Автоматическая кофеварка',
    caption: 'Домашний кофе без лишних хлопот',
  },
  {
    id: 'cezve',
    name: 'Турка',
    caption: 'Медленное приготовление на плите',
  },
  {
    id: 'french-press',
    name: 'Френч-пресс',
    caption: 'Насыщенный вкус и простое приготовление',
  },
  {
    id: 'pour-over',
    name: 'Пуровер',
    caption: 'Чистый вкус и фруктовые оттенки',
  },
  {
    id: 'moka',
    name: 'Гейзерная кофеварка',
    caption: 'Крепкий кофе на каждый день',
  },
]

/* ------------------------------------------------------------------ */
/*  Доставка и оплата                                                   */
/* ------------------------------------------------------------------ */
export const delivery = {
  note: 'Условия доставки в демонстрационном проекте условные.',
  cards: [
    {
      id: 'pickup',
      title: 'Самовывоз',
      icon: 'map-pin' as const,
      highlight: 'Бесплатно',
      rows: [
        { label: 'Адрес', value: contacts.address },
        { label: 'Время работы', value: contacts.hours },
        { label: 'Стоимость', value: 'Бесплатно' },
      ],
    },
    {
      id: 'moscow',
      title: 'Доставка по Москве',
      icon: 'truck' as const,
      highlight: 'от 350 ₽',
      rows: [
        { label: 'Курьерская доставка', value: '350 ₽' },
        { label: 'Бесплатно', value: 'при заказе от 4 000 ₽' },
        { label: 'Срок', value: '1–2 рабочих дня' },
        { label: 'За МКАД', value: 'стоимость рассчитывается отдельно' },
      ],
    },
    {
      id: 'russia',
      title: 'Доставка по России',
      icon: 'box' as const,
      highlight: '2–7 дней',
      rows: [
        { label: 'Службы', value: 'СДЭК или Почта России' },
        {
          label: 'Срок',
          value: '2–7 рабочих дней после отправки',
        },
        {
          label: 'Стоимость',
          value: 'зависит от региона и веса посылки',
        },
      ],
    },
  ],
  payment: {
    title: 'Оплата заказа',
    rows: [
      'При самовывозе — наличными или банковской картой.',
      'При доставке — после согласования заказа и способа оплаты.',
    ],
  },
}

/* ------------------------------------------------------------------ */
/*  Опт                                                                 */
/* ------------------------------------------------------------------ */
export const wholesale = {
  minOrder: 'от 5 кг',
  terms: [
    'Минимальный оптовый заказ — от 5 кг.',
    'Возможность объединить несколько позиций в одном заказе по согласованию.',
    'Фасовка — преимущественно 1 кг.',
    'Стоимость рассчитывается индивидуально с учётом ассортимента и объёма.',
    'Регулярные поставки обсуждаются отдельно.',
  ],
  note: 'Условия оптового сотрудничества в демонстрационном проекте условные.',
  audiences: ['Кофейни', 'Рестораны', 'Офисы'],
}

/* ------------------------------------------------------------------ */
/*  Основной оффер и CTA                                                */
/* ------------------------------------------------------------------ */
export const offer = {
  eyebrow: 'Розница и опт',
  title: 'Найдите свой кофе или начните сотрудничество с производителем!',
  lead: 'Познакомьтесь с ассортиментом собственного производства, узнайте подробнее о продукции и выберите подходящий формат покупки.',
  benefitsTitle: 'Что вы получите',
  benefits: [
    'Информацию о доступном ассортименте кофе и его характеристиках.',
    'Помощь в выборе продукции для дома, работы или кофейни.',
    'Возможность обсудить розничную покупку или оптовое сотрудничество.',
  ],
  extraTitle: 'Планируете покупку или ищете поставщика для бизнеса?',
  extraText:
    'Свяжитесь с нами заранее, чтобы уточнить актуальный ассортимент, наличие необходимого объёма и возможные сроки получения заказа.',
  decision: 'Сначала познакомьтесь с предложением — затем принимайте решение.',
  decisionText:
    'До оформления заказа можно уточнить стоимость продукции, доступные объёмы, варианты получения и условия оплаты.',
}

/* ------------------------------------------------------------------ */
/*  Контакты: подписи                                                   */
/* ------------------------------------------------------------------ */
export const contactsCopy = {
  eyebrow: 'Контакты',
  title: 'Остались вопросы? Мы на связи!',
  lead: 'Хотите узнать подробнее о кофе, уточнить наличие или обсудить сотрудничество? Свяжитесь с нами удобным способом.',
  phoneLabel: 'Телефон',
  addressLabel: 'Адрес кофейни',
  hoursLabel: 'Время работы',
  emptyValue: 'уточняется',
  mapTitle: 'Кофейня «Тихий жар»',
  mapNote: 'Схема условная: адрес и расположение в демонстрационном проекте примерные.',
  formTitle: 'Не нашли нужную информацию?',
  formText: 'Задайте вопрос в форме — ответим по наличию, форматам и условиям получения.',
}

/* ------------------------------------------------------------------ */
/*  Формы                                                               */
/* ------------------------------------------------------------------ */
export const formCopy = {
  retail: {
    title: 'Узнать о наличии',
    eyebrow: 'Розничный вопрос',
    description:
      'Оставьте контакт — расскажем о наличии, форматах и помоле выбранного кофе.',
    successTitle: 'Спасибо, обращение отправлено',
    successText:
      'Мы получили ваш контакт и свяжемся с вами, чтобы ответить на вопрос о наличии, форматах и помоле.',
    demoTitle: 'Форма заполнена корректно',
    demoText:
      'Обязательные поля заполнены, данные обращения проверены. В демонстрационной версии заявка не отправляется владельцу.',
  },
  wholesale: {
    title: 'Обсудить оптовое сотрудничество',
    eyebrow: 'Для бизнеса',
    description:
      'Расскажите о заведении и предполагаемом объёме — обсудим ассортимент, фасовку и условия поставки.',
    successTitle: 'Спасибо, заявка отправлена',
    successText:
      'Мы получили информацию о вашем заведении и свяжемся с вами, чтобы обсудить ассортимент, фасовку и условия поставки.',
    demoTitle: 'Форма заполнена корректно',
    demoText:
      'Обязательные поля заполнены, данные обращения проверены. В демонстрационной версии заявка не отправляется владельцу.',
  },
  /** Общий честный текст про демонстрационный режим отправки. */
  demoNote:
    'Демонстрационный режим: приём заявок ещё не подключён, данные не передаются владельцу сайта.',
  consentNote: 'Отправляя форму, вы соглашаетесь на обработку контактных данных.',
}

export const navCta = { label: 'Выбрать кофе', href: '#catalog' }
