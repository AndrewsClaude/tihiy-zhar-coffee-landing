import { contacts, contactsCopy, navCta, navigation, offer } from '../../config/site'
import { BeanMark } from '../ui/BrandLogo'
import { Icon } from '../ui/Icon'

export function Offer({
  onWholesale,
  onRetail,
}: {
  onWholesale: () => void
  onRetail: () => void
}) {
  return (
    <section className="section offer" id="offer" aria-labelledby="offer-title">
      <div className="container">
        <div className="offer__card">
          <div className="offer__decor" aria-hidden="true">
            <span className="offer__ring" />
            <BeanMark size={46} />
          </div>

          <div className="offer__content" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow__line" />
              {offer.eyebrow}
            </p>
            <h2 id="offer-title">{offer.title}</h2>
            <p className="offer__lead">{offer.lead}</p>

            <div className="offer__benefits">
              <p className="offer__benefits-title">{offer.benefitsTitle}</p>
              <ul>
                {offer.benefits.map((benefit) => (
                  <li key={benefit}>
                    <Icon name="check" size={16} />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="offer__actions">
              <a className="button button--primary" href={navCta.href}>
                Познакомиться с ассортиментом
                <Icon name="arrow-right" size={18} />
              </a>
              <button type="button" className="button button--ghost" onClick={onWholesale}>
                Обсудить оптовое сотрудничество
              </button>
            </div>
          </div>

          <aside className="offer__side" data-reveal data-reveal-delay="1">
            <div className="offer__side-block">
              <p className="offer__side-title">{offer.extraTitle}</p>
              <p>{offer.extraText}</p>
            </div>

            <div className="offer__decision">
              <span className="offer__decision-icon">
                <Icon name="scale" size={20} />
              </span>
              <div>
                <strong>{offer.decision}</strong>
                <p>{offer.decisionText}</p>
              </div>
            </div>

            <div className="offer__side-footer">
              <p>
                {contactsCopy.hoursLabel}: {contacts.hours}
              </p>
              <button type="button" className="text-link" onClick={onRetail}>
                Задать вопрос о покупке
                <Icon name="arrow-up-right" size={16} />
              </button>
            </div>
          </aside>
        </div>

        <nav className="offer__jump" aria-label="Быстрые переходы">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <span className="offer__address">
            <Icon name="map-pin" size={15} />
            {contacts.address}
          </span>
        </nav>
      </div>
    </section>
  )
}
