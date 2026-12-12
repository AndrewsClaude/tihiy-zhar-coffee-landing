import { brand } from '../../config/site'

export function BeanMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="17.2" cy="22" rx="7" ry="11.5" transform="rotate(-20 17.2 22)" />
      <path d="M16.6 11.9c-2.5 3.3-2.9 6-1.8 8.5 1.1 2.6.9 5.2-1 7.9" />
      <ellipse cx="30.2" cy="18.2" rx="6.8" ry="10.8" transform="rotate(27 30.2 18.2)" />
      <path d="M27.8 8.8c2.3 2.8 2.9 5.5 2 8-.9 2.5-.6 5 1.2 7.6" />
    </svg>
  )
}

interface BrandLogoProps {
  className?: string
  description?: string
  href?: string
}

export function BrandLogo({
  className = '',
  description = 'кофейня · производство',
  href = '#top',
}: BrandLogoProps) {
  return (
    <a className={`brand ${className}`.trim()} href={href} aria-label={`${brand.name} — на главную`}>
      <span className="brand__mark">
        <BeanMark size={30} />
      </span>
      <span className="brand__text">
        <span className="brand__name">{brand.name.toUpperCase()}</span>
        <span className="brand__tagline">{description}</span>
      </span>
    </a>
  )
}
