import { contacts, contactsCopy, images } from '../../config/site'
import { hasDirectContacts, phoneHref } from '../../lib/contacts'
import { Icon, type IconName } from '../ui/Icon'
import { MapSketch } from '../ui/MapSketch'
import { SectionHead } from '../ui/SectionHead'

interface ContactsProps {
  onAsk: () => void
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: IconName
  label: string
  children: React.ReactNode
}) {
  return (
    <li>
      <span className="contact-list__icon">
        <Icon name={icon} size={19} />
      </span>
      <span className="contact-list__body">
        <span className="contact-list__label">{label}</span>
        {children}
      </span>
    </li>
  )
}

export function Contacts({ onAsk }: ContactsProps) {
  const emptyValue = (
    <span className="contact-list__value is-empty">{contactsCopy.emptyValue}</span>
  )

  return (
    <section className="section contacts" id="contacts" aria-labelledby="contacts-title">
      <div className="container">
        <div className="contacts__head">
          <SectionHead
            align="left"
            eyebrow={contactsCopy.eyebrow}
            title={contactsCopy.title}
            titleId="contacts-title"
            lead={contactsCopy.lead}
          />
          <div className="contacts__head-photo" data-reveal>
            <img
              src={images.cupShot}
              alt="Чашка кофе на столе в кофейне"
              width={700}
              height={384}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="contacts__grid">
          <div className="contact-card" data-reveal>
            <h3 className="contact-card__title">Связаться напрямую</h3>

            {!hasDirectContacts && (
              <p className="demo-note demo-note--inline">
                <Icon name="info" size={16} />
                {contacts.demoNote}
              </p>
            )}

            <ul className="contact-list">
              <ContactRow icon="phone" label={contactsCopy.phoneLabel}>
                {contacts.phone ? (
                  <a className="contact-list__value" href={`tel:${phoneHref}`}>
                    {contacts.phone}
                  </a>
                ) : (
                  emptyValue
                )}
              </ContactRow>

              {contacts.socials.map((social) => (
                <ContactRow key={social.id} icon={social.id} label={social.label}>
                  {social.href ? (
                    <a
                      className="contact-list__value"
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      {social.href.replace(/^https?:\/\//, '')}
                    </a>
                  ) : (
                    emptyValue
                  )}
                </ContactRow>
              ))}

              <ContactRow icon="map-pin" label={contactsCopy.addressLabel}>
                <span className="contact-list__value">{contacts.address}</span>
              </ContactRow>

              <ContactRow icon="clock" label={contactsCopy.hoursLabel}>
                <span className="contact-list__value">{contacts.hours}</span>
              </ContactRow>
            </ul>

            <div className="contact-card__ask">
              <div>
                <strong>{contactsCopy.formTitle}</strong>
                <p>{contactsCopy.formText}</p>
              </div>
              <button type="button" className="button button--dark" onClick={onAsk}>
                Задать вопрос
                <Icon name="arrow-right" size={17} />
              </button>
            </div>
          </div>

          <div className="map-card" data-reveal data-reveal-delay="1">
            <div
              className="map-card__art"
              role="img"
              aria-label={`Схема расположения: ${contacts.address}`}
            >
              <MapSketch />
              <span className="map-card__pin-label">Мы здесь</span>
            </div>

            <div className="map-card__body">
              <p className="map-card__label">
                <Icon name="map-pin" size={16} />
                {contactsCopy.mapTitle}
              </p>
              <strong>{contacts.address}</strong>
              <span>{contacts.hours}</span>
              <p className="map-card__note">
                <Icon name="info" size={14} />
                {contactsCopy.mapNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
