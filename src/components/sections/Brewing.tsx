import { brewMethods, packFormats } from '../../config/site'
import { Icon } from '../ui/Icon'
import { PackBag } from '../ui/PackBag'
import { SectionHead } from '../ui/SectionHead'

export function Brewing() {
  return (
    <section className="section brewing" id="brewing" aria-labelledby="brewing-title">
      <div className="container">
        <SectionHead
          eyebrow="Форматы и приготовление"
          title="Кофе для вашего способа приготовления"
          titleId="brewing-title"
          lead="Выберите подходящий объём упаковки и способ приготовления. Подскажем, на что обратить внимание при выборе."
        />

        <div className="pack-formats">
          {packFormats.map((format, index) => (
            <article
              className={`pack-format pack-format--${format.id}`}
              key={format.id}
              data-reveal
              data-reveal-delay={String(index + 1)}
            >
              <div className="pack-format__art">
                <span className="pack-format__halo" aria-hidden="true" />
                <PackBag id={format.id} weight={format.weight} />
              </div>
              <div className="pack-format__content">
                <div className="pack-format__top">
                  <h3>{format.title}</h3>
                  <span className="pack-format__weight">{format.weight}</span>
                </div>
                <p>{format.description}</p>
                <span className="pack-format__note">{format.note}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="brew-panel">
          <div className="brew-panel__head" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow__line" />
              Способы приготовления
            </p>
            <h3>Один кофе — разные сценарии</h3>
            <p>
              Зерновой кофе подходит для домашних и профессиональных способов
              приготовления. Помол уточним при заказе.
            </p>
          </div>
          <ul className="brew-grid">
            {brewMethods.map((method) => (
              <li key={method.id} data-reveal>
                <span className="brew-grid__icon">
                  <Icon name={method.id} size={30} />
                </span>
                <strong>{method.name}</strong>
                <span>{method.caption}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="brewing__footnote" data-reveal>
          <Icon name="info" size={17} />
          Весь кофе в каталоге — зерновой. Возможность помола уточняется при
          оформлении заказа.
        </p>
      </div>
    </section>
  )
}
