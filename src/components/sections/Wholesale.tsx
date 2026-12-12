import { images, wholesale } from '../../config/site'
import { Icon } from '../ui/Icon'

interface WholesaleProps {
  onOpenForm: () => void
}

export function Wholesale({ onOpenForm }: WholesaleProps) {
  return (
    <section className="wholesale" id="wholesale" aria-labelledby="wholesale-title">
      <div className="wholesale__bg" aria-hidden="true">
        <img src={images.wholesaleBg} alt="" width={1400} height={318} loading="lazy" decoding="async" />
      </div>

      <div className="container wholesale__inner">
        <div className="wholesale__content" data-reveal>
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__line" />
            Оптовое сотрудничество
          </p>
          <h2 id="wholesale-title">Ищете кофе для своего заведения?</h2>
          <p className="wholesale__lead">
            Рассматриваете нового поставщика для кофейни, ресторана или офиса?
            Расскажите о своих потребностях и предполагаемом объёме закупки, чтобы
            обсудить возможные условия сотрудничества.
          </p>
          <ul className="wholesale__audiences" aria-label="Кому подходит оптовое сотрудничество">
            {wholesale.audiences.map((audience) => (
              <li key={audience}>
                <Icon name="bean" size={14} />
                {audience}
              </li>
            ))}
          </ul>
          <div className="wholesale__stat">
            <strong>{wholesale.minOrder}</strong>
            <span>минимальный оптовый заказ</span>
          </div>
        </div>

        <div className="wholesale__panel" data-reveal data-reveal-delay="1">
          <div className="wholesale__panel-head">
            <span className="wholesale__panel-icon">
              <Icon name="handshake" size={22} />
            </span>
            <div>
              <strong>Условия сотрудничества</strong>
              <span>Демонстрационные условия</span>
            </div>
          </div>

          <ul className="wholesale__terms">
            {wholesale.terms.map((term) => (
              <li key={term}>
                <Icon name="check" size={15} />
                {term}
              </li>
            ))}
          </ul>

          <button type="button" className="button button--light button--full" onClick={onOpenForm}>
            Обсудить оптовое сотрудничество
            <Icon name="arrow-right" size={18} />
          </button>
          <p className="wholesale__note">
            <Icon name="info" size={14} />
            {wholesale.note}
          </p>
        </div>
      </div>
    </section>
  )
}
