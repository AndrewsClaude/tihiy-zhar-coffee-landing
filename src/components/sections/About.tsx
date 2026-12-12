import { images } from '../../config/site'
import { Icon } from '../ui/Icon'

const points = [
  {
    icon: 'bean' as const,
    title: 'Кофейня и производство',
    text: 'Один бренд для чашки в кофейне и упаковки домой.',
  },
  {
    icon: 'bag' as const,
    title: 'Три формата',
    text: '250 г, 500 г и 1 кг — под разные сценарии.',
  },
  {
    icon: 'handshake' as const,
    title: 'Розница и опт',
    text: 'Для дома, офиса, кофейни или ресторана.',
  },
]

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__inner">
        <div className="about__visual" data-reveal>
          <figure className="about__main">
            <img
              src={images.brandDetail}
              alt="Крупный план упаковки «Тихий жар»: логотип, терракотовый пейзаж и кофейные зёрна"
              width={900}
              height={1018}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure className="about__secondary">
            <img
              src={images.cupShot}
              alt="Чашка свежесваренного кофе с латте-артом"
              width={700}
              height={384}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="about__badge">
            <Icon name="sparkle" size={18} />
            <span>
              <strong>Тихий жар</strong>
              кофейня · производство
            </span>
          </div>
        </div>

        <div className="about__content" data-reveal data-reveal-delay="1">
          <p className="eyebrow">
            <span className="eyebrow__line" />О бренде и производстве
          </p>
          <h2 id="about-title">Кофе начинается с внимания к деталям</h2>
          <p className="about__lead">
            «Тихий жар» — кофейня с собственным производством кофе. Здесь можно не
            только попробовать кофейные напитки, но и познакомиться с продукцией,
            которую можно приобрести для дома или своего заведения.
          </p>
          <p>
            Мы объединяем кофейню и собственное производство, чтобы вы могли выбрать
            кофе для своего ежедневного ритуала или обсудить поставки для бизнеса.
          </p>

          <ul className="about__points">
            {points.map((point) => (
              <li key={point.title}>
                <span className="about__point-icon">
                  <Icon name={point.icon} size={20} />
                </span>
                <span>
                  <strong>{point.title}</strong>
                  {point.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="about__actions">
            <a className="button button--dark" href="#catalog">
              Смотреть ассортимент
              <Icon name="arrow-right" size={18} />
            </a>
            <a className="text-link" href="#wholesale">
              Условия для бизнеса
              <Icon name="arrow-up-right" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
