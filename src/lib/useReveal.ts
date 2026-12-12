import { useEffect } from 'react'

/**
 * Мягкое появление блоков при прокрутке.
 * Класс reveal-enabled ставится только когда анимация возможна,
 * поэтому без JS и при prefers-reduced-motion весь контент виден сразу.
 */
export function useReveal() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (items.length === 0) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'))
      return
    }

    const root = document.documentElement
    root.classList.add('reveal-enabled')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )

    items.forEach((item) => observer.observe(item))

    const fallback = window.setTimeout(() => {
      items.forEach((item) => item.classList.add('is-visible'))
    }, 2500)

    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
      root.classList.remove('reveal-enabled')
    }
  }, [])
}
