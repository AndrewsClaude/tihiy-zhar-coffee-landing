import { useEffect, useId, useState } from 'react'
import { contacts, navCta, navigation } from '../../config/site'
import { BrandLogo } from '../ui/BrandLogo'
import { Icon } from '../ui/Icon'

const sectionIds = navigation
  .map((item) => item.href.replace('#', ''))
  .filter((id) => id !== 'top')

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('top')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    let frame = 0

    function update() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 16)
        const marker = window.scrollY + Math.min(window.innerHeight * 0.32, 260)
        let current = 'top'
        let bestTop = -Infinity
        for (const id of sectionIds) {
          const element = document.getElementById(id)
          if (!element) continue
          const top = element.getBoundingClientRect().top + window.scrollY
          if (top <= marker && top > bestTop) {
            current = id
            bestTop = top
          }
        }
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 8) {
          current = sectionIds[sectionIds.length - 1] ?? current
        }
        setActiveId(current)
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    document.body.classList.add('menu-open')

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    function onResize() {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.classList.remove('menu-open')
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`.trim()}>
      <div className="container header__inner">
        <BrandLogo />

        <nav className="header__nav" aria-label="Основная навигация">
          {navigation.map((item) => {
            const id = item.href.replace('#', '')
            const active = activeId === id
            return (
              <a
                key={item.href}
                className={`header__link ${active ? 'is-active' : ''}`.trim()}
                href={item.href}
                aria-current={active ? 'true' : undefined}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="header__actions">
          <a className="button button--dark button--sm header__cta" href={navCta.href}>
            {navCta.label}
            <Icon name="arrow-right" size={17} />
          </a>
          <button
            type="button"
            className="burger"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <button type="button" className="menu-backdrop" aria-label="Закрыть меню" onClick={close} />
          <div className="mobile-menu" id={menuId}>
            <nav aria-label="Мобильная навигация" className="mobile-menu__nav">
              {navigation.map((item, index) => (
                <a key={item.href} href={item.href} onClick={close}>
                  <span className="mobile-menu__index">0{index + 1}</span>
                  {item.label}
                  <Icon name="arrow-up-right" size={18} />
                </a>
              ))}
            </nav>
            <div className="mobile-menu__footer">
              <a className="button button--full" href={navCta.href} onClick={close}>
                {navCta.label}
                <Icon name="arrow-right" size={18} />
              </a>
              <p>
                {contacts.address}
                <br />
                {contacts.hours}
              </p>
            </div>
          </div>
        </>
      )}
    </header>
  )
}
