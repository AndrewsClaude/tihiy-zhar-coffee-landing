import type { ReactNode } from 'react'

interface SectionHeadProps {
  eyebrow?: string
  title: ReactNode
  titleId?: string
  lead?: ReactNode
  align?: 'left' | 'center'
  className?: string
  children?: ReactNode
}

export function SectionHead({
  eyebrow,
  title,
  titleId,
  lead,
  align = 'center',
  className = '',
  children,
}: SectionHeadProps) {
  return (
    <div className={`section-head section-head--${align} ${className}`.trim()}>
      {eyebrow && (
        <p className="eyebrow">
          <span className="eyebrow__line" />
          {eyebrow}
        </p>
      )}
      <h2 id={titleId}>{title}</h2>
      {lead && <p className="section__lead">{lead}</p>}
      {children}
    </div>
  )
}
