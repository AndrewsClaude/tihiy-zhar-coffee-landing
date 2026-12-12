import { useId } from 'react'
import type { PackageId } from '../../config/site'

const accents: Record<PackageId, string> = {
  '250': '#B87550',
  '500': '#74785D',
  '1000': '#56382A',
}

interface PackBagProps {
  id: PackageId
  weight: string
  className?: string
}

/** Стилизованная упаковка «Тихого жара» — иллюстрация для блока форматов. */
export function PackBag({ id, weight, className = '' }: PackBagProps) {
  const uid = useId().replace(/:/g, '')
  const accent = accents[id]

  return (
    <svg
      viewBox="0 0 220 300"
      className={`pack-bag ${className}`.trim()}
      role="img"
      aria-label={`Упаковка кофе ${weight}`}
    >
      <defs>
        <linearGradient id={`kraft-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D8B088" />
          <stop offset="0.55" stopColor="#C49A6C" />
          <stop offset="1" stopColor="#A97C4F" />
        </linearGradient>
        <linearGradient id={`shade-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8A6136" stopOpacity="0" />
          <stop offset="0.72" stopColor="#8A6136" stopOpacity="0" />
          <stop offset="1" stopColor="#8A6136" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`label-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF6EE" />
          <stop offset="1" stopColor="#F1E5D6" />
        </linearGradient>
        <clipPath id={`art-${uid}`}>
          <rect x="64" y="122" width="92" height="86" rx="3" />
        </clipPath>
      </defs>

      <ellipse cx="110" cy="283" rx="70" ry="8" fill="#56382A" opacity="0.12" />

      {/* верхний запай */}
      <rect x="31" y="20" width="158" height="26" rx="4" fill={`url(#kraft-${uid})`} />
      <path d="M31 32h158" stroke="#8A6136" strokeWidth="1" opacity="0.35" />
      <path d="M37 24v18M183 24v18" stroke="#8A6136" strokeWidth="1" opacity="0.2" />

      {/* корпус */}
      <path
        d="M31 44h158l-7 220q-.5 13-14 13H52q-13.5 0-14-13L31 44Z"
        fill={`url(#kraft-${uid})`}
      />
      <path
        d="M31 44h158l-7 220q-.5 13-14 13H52q-13.5 0-14-13L31 44Z"
        fill={`url(#shade-${uid})`}
      />
      <path d="M38 44v220q0 10 11 11" fill="none" stroke="#8A6136" strokeWidth="1.2" opacity="0.35" />
      <path d="M182 44v220q0 10-11 11" fill="none" stroke="#F3D9B8" strokeWidth="1.2" opacity="0.25" />

      {/* клапан дегазации */}
      <circle cx="110" cy="72" r="9" fill="#B98F62" opacity="0.55" />
      <circle cx="110" cy="72" r="9" fill="none" stroke="#8A6136" strokeWidth="1" opacity="0.3" />
      <circle cx="107.5" cy="70.5" r="1" fill="#56382A" opacity="0.45" />
      <circle cx="112" cy="73.5" r="0.9" fill="#56382A" opacity="0.35" />

      {/* этикетка */}
      <rect x="58" y="94" width="104" height="142" rx="5" fill={`url(#label-${uid})`} />
      <rect x="58" y="94" width="104" height="142" rx="5" fill="none" stroke="#D9C4AE" strokeWidth="1" />

      {/* логотип на этикетке */}
      <g fill="none" stroke="#56382A" strokeWidth="1.4" strokeLinecap="round">
        <ellipse cx="103.5" cy="106" rx="3.4" ry="5.5" transform="rotate(-20 103.5 106)" />
        <path d="M103.1 101c-1.2 1.6-1.4 2.9-.8 4.1.6 1.2.4 2.4-.5 3.6" strokeWidth="0.8" />
        <ellipse cx="110" cy="104.4" rx="3.2" ry="5.2" transform="rotate(27 110 104.4)" />
        <path d="M108.9 99.9c1.1 1.3 1.4 2.6 1 3.8-.4 1.2-.3 2.4.6 3.6" strokeWidth="0.8" />
      </g>
      <text
        x="110"
        y="121"
        textAnchor="middle"
        fill="#56382A"
        fontFamily="Manrope, sans-serif"
        fontSize="7"
        fontWeight="700"
        letterSpacing="1.6"
      >
        ТИХИЙ ЖАР
      </text>
      <path d="M76 126h68" stroke="#56382A" strokeWidth="0.6" opacity="0.35" />

      {/* иллюстрация: горы и лист */}
      <g clipPath={`url(#art-${uid})`}>
        <rect x="64" y="122" width="92" height="86" fill="#E9D9C8" />
        <path d="M64 166c16-14 28-7 38-16 11-10 24-5 32 2 7 6 14 4 22-2v58H64v-42Z" fill={accent} opacity="0.88" />
        <path d="M64 184c18-12 29-2 40-12 12-11 28-4 36 4 6 5 11 3 16 0v32H64v-24Z" fill={accent} />
        <path d="M64 202c15-8 27 0 39-7 13-8 26-1 34 4 7 4 13 2 19-1v10H64v-6Z" fill="#56382A" opacity="0.9" />
        <g stroke="#56382A" strokeWidth="1.8" strokeLinecap="round" fill="none">
          <path d="M144 199c-2-13-2-22 3-32" />
          <path d="M147 178c-7-1-11-4-12-9 6-1 11 1 15 5" fill="#56382A" stroke="none" />
          <path d="M150 168c-2-6-1-10 2-14 4 4 5 8 3 13" fill="#56382A" stroke="none" />
          <path d="M152 181c6-1 10-4 12-9-6-1-11 1-15 5" fill="#56382A" stroke="none" />
          <path d="M143 190c-6 0-10-2-13-6 5-2 10-1 14 2" fill="#56382A" stroke="none" />
        </g>
      </g>

      {/* вес */}
      <rect x="84" y="214" width="52" height="14" rx="7" fill={accent} opacity="0.14" />
      <text
        x="110"
        y="224"
        textAnchor="middle"
        fill="#56382A"
        fontFamily="Manrope, sans-serif"
        fontSize="8"
        fontWeight="600"
        letterSpacing="0.6"
      >
        {weight}
      </text>

      <text
        x="110"
        y="244"
        textAnchor="middle"
        fill="#82634E"
        fontFamily="Manrope, sans-serif"
        fontSize="4.8"
        letterSpacing="0.8"
      >
        ЗЕРНОВОЙ КОФЕ · СОБСТВЕННОЕ ПРОИЗВОДСТВО
      </text>

      {/* нижняя складка */}
      <path d="M45 262h130" stroke="#8A6136" strokeWidth="1" opacity="0.2" strokeDasharray="2 4" />
    </svg>
  )
}
