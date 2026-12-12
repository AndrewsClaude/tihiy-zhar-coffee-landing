import { images } from '../../config/site'
import { Icon } from '../ui/Icon'

interface HeroProps {
  onWholesale: () => void
}

export function Hero({ onWholesale }: HeroProps) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true">
        <span className="hero__halo" />
        <svg className="hero__arcs" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="226" stroke="currentColor" />
          <circle cx="300" cy="300" r="286" stroke="currentColor" strokeDasharray="2 10" />
        </svg>
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__line" />
            Кофейня и собственное производство
          </p>
          <h1 id="hero-title" data-reveal data-reveal-delay="1">
            Выбирайте кофе собственного производства для дома и бизнеса
          </h1>
          <h2 className="hero__lead" data-reveal data-reveal-delay="2">
            Познакомьтесь с ассортиментом кофейни, попробуйте наши напитки или
            выберите кофе для приготовления дома. Расскажем о продукции и поможем
            разобраться с выбором, даже если вы не профессиональный бариста.
          </h2>
          <div className="hero__actions" data-reveal data-reveal-delay="3">
            <a className="button button--primary" href="#catalog">
              Познакомиться с ассортиментом
              <Icon name="arrow-right" size={18} />
            </a>
            <button type="button" className="button button--ghost" onClick={onWholesale}>
              Обсудить оптовое сотрудничество
            </button>
          </div>
          <dl className="hero__facts" data-reveal data-reveal-delay="4">
            <div>
              <dt>Ассортимент</dt>
              <dd>12 позиций</dd>
            </div>
            <div>
              <dt>Форматы</dt>
              <dd>250 г — 1 кг</dd>
            </div>
            <div>
              <dt>Покупка</dt>
              <dd>Розница и опт</dd>
            </div>
          </dl>
        </div>

        <div className="hero__visual" data-reveal data-reveal-delay="2">
          <figure className="hero__photo">
            <img
              src={images.heroBag}
              alt="Крафтовая упаковка кофе «Тихий жар» с рассыпанными кофейными зёрнами"
              width={1040}
              height={1138}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>
              <Icon name="leaf" size={17} />
              Кофе собственного производства
            </figcaption>
          </figure>

          <div className="hero__stamp" aria-hidden="true">
            <span>Собственное</span>
            <strong>производство</strong>
            <i />
          </div>

          <div className="hero__mini">
            <div className="hero__mini-photo">
              <img
                src={images.cupShot}
                alt=""
                width={700}
                height={384}
                loading="eager"
                decoding="async"
              />
            </div>
            <div>
              <strong>Готовим здесь же</strong>
              <span>Сварим кофе в нашей кофейне</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
