import type { ReactNode, SVGProps } from 'react'

export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'chevron-down'
  | 'close'
  | 'menu'
  | 'check'
  | 'phone'
  | 'telegram'
  | 'vk'
  | 'map-pin'
  | 'clock'
  | 'truck'
  | 'box'
  | 'card'
  | 'handshake'
  | 'question'
  | 'shield'
  | 'compass'
  | 'store'
  | 'clipboard'
  | 'leaf'
  | 'bag'
  | 'info'
  | 'sparkle'
  | 'bean'
  | 'scale'
  | 'coffee-cup'
  | 'mail'
  | 'espresso-machine'
  | 'auto-machine'
  | 'cezve'
  | 'french-press'
  | 'pour-over'
  | 'moka'

const icons: Record<IconName, ReactNode> = {
  'arrow-right': (
    <>
      <path d="M3.5 12h16" />
      <path d="m13 5.5 6.5 6.5-6.5 6.5" />
    </>
  ),
  'arrow-up-right': (
    <>
      <path d="M6.5 17.5 18 6" />
      <path d="M8 6h10v10" />
    </>
  ),
  'chevron-down': <path d="m5.5 9 6.5 6.5L18.5 9" />,
  close: <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />,
  menu: <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />,
  check: <path d="m4 12.5 5 5L20 6" />,
  phone: (
    <path d="M7 3.5h2.6l1.6 4.2-2 1.6a13.5 13.5 0 0 0 5.5 5.5l1.6-2 4.2 1.6V17a2.4 2.4 0 0 1-2.6 2.4A16.6 16.6 0 0 1 4.6 6.1 2.4 2.4 0 0 1 7 3.5Z" />
  ),
  telegram: (
    <>
      <path d="M21.3 3.8 2.7 11c-.8.3-.8 1.4.1 1.6l4.8 1.4 1.8 5.5c.2.7 1.1.9 1.6.2l2.5-2.8 4.4 3.2c.6.4 1.4.1 1.6-.6l3.2-14.5c.2-.9-.6-1.6-1.4-1.2Z" />
      <path d="m7.6 13.8 10.1-7-7.7 8.5" />
    </>
  ),
  vk: (
    <>
      <rect x="2.8" y="4.2" width="18.4" height="15.6" rx="4.8" />
      <path d="m6.4 8.6 2.6 6.8 2.6-6.8" />
      <path d="M15.2 8.6v6.8M19 8.6l-3.4 3.4L19 15.4" />
    </>
  ),
  'map-pin': (
    <>
      <path d="M12 21.2s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12Z" />
      <circle cx="12" cy="9.2" r="2.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 6.8v5.7l3.7 2.1" />
    </>
  ),
  truck: (
    <>
      <path d="M2.8 5.8h10.7v9.9H2.8z" />
      <path d="M13.5 9.3h3.6l3 3.2v3.2h-6.6z" />
      <circle cx="6.6" cy="17.7" r="2" />
      <circle cx="17" cy="17.7" r="2" />
    </>
  ),
  box: (
    <>
      <path d="m3.2 8.3 8.8-4.5 8.8 4.5v7.4L12 20.2l-8.8-4.5V8.3Z" />
      <path d="m3.2 8.3 8.8 4.5 8.8-4.5M12 12.8v7.4" />
      <path d="m7.5 6.2 8.8 4.4v3.2" />
    </>
  ),
  card: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2.6" />
      <path d="M2.5 9.5h19M6 14.5h4" />
    </>
  ),
  handshake: (
    <>
      <path d="M3 10.3 6.4 7l4.2 1.4 1.4-.9 5 3.4" />
      <path d="M21 10.3 17.6 7l-3.2 1.1" />
      <path d="m3 10.3 3.1 2.8 2.4 2.4a1.9 1.9 0 0 0 2.7 0l.4-.4" />
      <path d="m7.9 13.6 2 2a1.9 1.9 0 0 0 2.7 0l.4-.4" />
      <path d="m10.8 15.7 2.1 2.1a1.9 1.9 0 0 0 2.7 0l3.5-3.6" />
    </>
  ),
  question: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M9.4 9.1a2.7 2.7 0 1 1 4 2.4c-.9.5-1.4 1.1-1.4 2.2" />
      <path d="M12 16.9h.01" />
    </>
  ),
  shield: (
    <>
      <path d="M12 21c4.5-2 7-5.5 7-9.6V5.9L12 3 5 5.9v5.5c0 4.1 2.5 7.6 7 9.6Z" />
      <path d="m8.9 11.7 2.1 2.1 4.2-4.3" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  store: (
    <>
      <path d="M4 9.6 5.5 4h13L20 9.6" />
      <path d="M4 9.6c0 1.4 1.1 2.5 2.5 2.5S9 10.9 9 9.5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5c0 1.4 1.1 2.5 2.5 2.5S19 10.9 19 9.5" />
      <path d="M5 12v8h14v-8" />
      <path d="M9.5 20v-4.5h5V20" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="16.5" rx="2" />
      <path d="M9 4.5V3h6v1.5M8.5 9h7M8.5 12.5h7M8.5 16h4" />
    </>
  ),
  leaf: (
    <>
      <path d="M20.5 3.8C11 3.8 5 8 5 15.1c0 3 2.1 5.1 5 5.1 7.1 0 10.5-7 10.5-16.4Z" />
      <path d="M4.5 20.5C7.5 14 12 10.4 18 8.3" />
    </>
  ),
  bag: (
    <>
      <path d="M5.4 8h13.2l1 12.5H4.4L5.4 8Z" />
      <path d="M9 10.5V6.7a3 3 0 0 1 6 0v3.8" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 11v5.3M12 7.9h.01" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3.5 13.5 9l5.5 1.5-5.5 1.5L12 17.5l-1.5-5.5L5 10.5 10.5 9 12 3.5Z" />
      <path d="M18.5 16.5 19 18l1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5Z" />
    </>
  ),
  bean: (
    <>
      <path d="M19.6 4.4c-3.2-3.2-8.5-2.8-11.9 1.2S4.3 15 7.5 18.2s8.5 2.8 11.9-1.2 3.4-9.4.2-12.6Z" />
      <path d="M7.2 17.2c4.5-1.3 7.2-6.6 9.5-11.4" />
    </>
  ),
  scale: (
    <>
      <path d="M12 3.5V21M7.5 21h9M3.5 7h17" />
      <path d="m6 7-2.8 6.2h5.6L6 7ZM18 7l-2.8 6.2h5.6L18 7Z" />
    </>
  ),
  'coffee-cup': (
    <>
      <path d="M4 8.5h12V14a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8.5Z" />
      <path d="M16 9.5h1.8a3 3 0 0 1 0 6H16" />
      <path d="M7 5.5c.7-.8.7-1.6 0-2.4M11 5.5c.7-.8.7-1.6 0-2.4" />
    </>
  ),
  mail: (
    <>
      <rect x="2.8" y="5" width="18.4" height="14" rx="2.4" />
      <path d="m3.6 6.3 8.4 6.4 8.4-6.4" />
    </>
  ),
  'espresso-machine': (
    <>
      <rect x="3.3" y="3.5" width="11.4" height="13.5" rx="2" />
      <path d="M14.7 6.8h2.9v8.8a2 2 0 0 1-2 2" />
      <path d="M3.3 10.5h11.4" />
      <path d="M7.2 13.5h4v2a2 2 0 0 1-4 0v-2Z" />
      <path d="M11.2 14h1.1a1.1 1.1 0 0 1 0 2.2h-1.1" />
      <path d="M6.3 6.5h1.6" />
    </>
  ),
  'auto-machine': (
    <>
      <rect x="5.3" y="3" width="13.4" height="18" rx="2" />
      <path d="M8.2 6h4.3" />
      <circle cx="15.7" cy="6.2" r=".8" />
      <path d="M7.5 10.5h9V14a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-3.5Z" />
      <path d="M16.5 11.5h1a1.2 1.2 0 0 1 0 2.4h-1" />
      <path d="M7.5 19h9" />
    </>
  ),
  cezve: (
    <>
      <path d="M5.3 8.3h9.2l-1.2 9.6H6.5L5.3 8.3Z" />
      <path d="M14 10.2 21 7.6" />
      <path d="M8.2 5.3c.7-.8.7-1.6 0-2.4M11.6 5.3c.7-.8.7-1.6 0-2.4" />
    </>
  ),
  'french-press': (
    <>
      <path d="M6.8 7.2h10.4v10.6a2.3 2.3 0 0 1-2.3 2.3H9.1a2.3 2.3 0 0 1-2.3-2.3V7.2Z" />
      <path d="M6.8 7.2C6.8 5.1 9.1 3.6 12 3.6s5.2 1.5 5.2 3.6" />
      <path d="M12 3v7M9.8 3.4h4.4M9.8 10.2h4.4" />
      <path d="M6.8 8.6h10.4M17.2 10h1.4a1.5 1.5 0 0 1 0 3h-1.4" />
    </>
  ),
  'pour-over': (
    <>
      <path d="M6.8 3.6h10.4l-3.5 6.2H10.3L6.8 3.6Z" />
      <path d="M9.1 9.8h5.8" />
      <path d="M12 10v2" />
      <path d="M7 14.3h10v2.9a3.2 3.2 0 0 1-3.2 3.2h-3.6A3.2 3.2 0 0 1 7 17.2v-2.9Z" />
      <path d="M17 15.1h1.1a1.4 1.4 0 0 1 0 2.8H17" />
      <path d="M7.5 6.2h9" />
    </>
  ),
  moka: (
    <>
      <path d="M8.2 3.2h7.6l-1 5.1H9.2l-1-5.1Z" />
      <path d="M9 8.3h6l2 9a2.1 2.1 0 0 1-2.1 2.5H9.1A2.1 2.1 0 0 1 7 17.3l2-9Z" />
      <path d="M7.4 12.2h9.2" />
      <path d="m17 9.7 3.2-1.5v4.1l-1.5-.6" />
    </>
  ),
}

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName
  size?: number
}

export function Icon({ name, size = 24, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {icons[name]}
    </svg>
  )
}
