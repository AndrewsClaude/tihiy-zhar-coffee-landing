import { brand, contacts, contactsCopy, navigation } from '../../config/site'
import { activeSocials, phoneHref } from '../../lib/contacts'
import { BeanMark } from '../ui/BrandLogo'
import { Icon } from '../ui/Icon'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a className="footer__logo" href="#top" aria-label={`${brand.name} — на главную`}>
            <span className="footer__mark">
              <BeanMark size={28} />
            </span>
            <span>
              <strong>{brand.name.toUpperCase()}</strong>
              <span>кофейня · производство</span>
            </span>
          </a>
          <p className="footer__tagline">{brand.tagline}</p>
          <p className="footer__note">{contacts.addressNote}</p>
        </div>

        <nav className="footer__nav" aria-label="Разделы сайта">
          <h2>Разделы</h2>
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__contacts">
          <h2>Контакты</h2>
          <ul>
            <li>
              <Icon name="map-pin" size={16} />
              <span>{contacts.address}</span>
            </li>
            <li>
              <Icon name="clock" size={16} />
              <span>{contacts.hours}</span>
            </li>
            <li>
              <Icon name="phone" size={16} />
              {contacts.phone ? (
                <a href={`tel:${phoneHref}`}>{contacts.phone}</a>
              ) : (
                <span className="footer__empty">
                  {contactsCopy.phoneLabel}: {contactsCopy.emptyValue}
                </span>
              )}
            </li>
          </ul>

          {activeSocials.length > 0 ? (
            <div className="footer__socials">
              {activeSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer__social"
                >
                  <Icon name={social.id} size={18} />
                  {social.label}
                </a>
              ))}
            </div>
          ) : (
            <p className="footer__socials-note">
              Ссылки на социальные сети добавляются в конфигурации сайта.
            </p>
          )}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} «{brand.name}». {brand.tagline}.
        </p>
        <p className="footer__legal">
          Демонстрационный проект для портфолио. Бренд, ассортимент, цены и условия
          указаны в качестве примера.
        </p>
      </div>
    </footer>
  )
}
