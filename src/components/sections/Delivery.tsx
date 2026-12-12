import { delivery } from '../../config/site'
import { Icon } from '../ui/Icon'
import { SectionHead } from '../ui/SectionHead'

export function Delivery() {
  return (
    <section className="section delivery" id="delivery" aria-labelledby="delivery-title">
      <div className="container">
        <div className="delivery__head">
          <SectionHead
            align="left"
            eyebrow="Доставка и получение"
            title="Выбирайте удобный способ получения кофе"
            titleId="delivery-title"
            lead="Забрать самостоятельно в кофейне, заказать курьера по Москве или отправить посылку по России."
          />
          <p className="demo-note" data-reveal>
            <Icon name="info" size={16} />
            {delivery.note}
          </p>
        </div>

        <div className="delivery-grid">
          {delivery.cards.map((card, index) => (
            <article
              className="delivery-card"
              key={card.id}
              data-reveal
              data-reveal-delay={String(index + 1)}
            >
              <div className="delivery-card__top">
                <span className="delivery-card__icon">
                  <Icon name={card.icon} size={24} />
                </span>
                <span className="delivery-card__highlight">{card.highlight}</span>
              </div>
              <h3>{card.title}</h3>
              <dl className="delivery-card__rows">
                {card.rows.map((row) => (
                  <div key={`${card.id}-${row.label}`}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              {card.id === 'pickup' && (
                <a className="text-link delivery-card__link" href="#contacts">
                  Адрес и схема
                  <Icon name="arrow-up-right" size={16} />
                </a>
              )}
            </article>
          ))}
        </div>

        <div className="payment-strip" data-reveal>
          <div className="payment-strip__title">
            <span className="payment-strip__icon">
              <Icon name="card" size={22} />
            </span>
            <h3>{delivery.payment.title}</h3>
          </div>
          <ul>
            {delivery.payment.rows.map((row) => (
              <li key={row}>
                <Icon name="check" size={15} />
                {row}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
