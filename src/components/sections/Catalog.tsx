import { useState } from 'react'
import {
  catalogFilters,
  catalogNotes,
  products,
  type FilterId,
  type PackageId,
  type Product,
} from '../../config/site'
import { plural } from '../../lib/format'
import { Icon } from '../ui/Icon'
import { ProductCard } from './ProductCard'

interface CatalogProps {
  onDetails: (product: Product, packageId: PackageId) => void
  onAvailability: (product: Product, packageId: PackageId) => void
  onHelp: () => void
}

export function Catalog({ onDetails, onAvailability, onHelp }: CatalogProps) {
  const [filter, setFilter] = useState<FilterId>('all')

  const matches = (product: Product, id: FilterId) => id === 'all' || product.filters.includes(id)
  const visible = products.filter((product) => matches(product, filter))

  return (
    <section className="section catalog" id="catalog" aria-labelledby="catalog-title">
      <div className="container">
        <div className="catalog__head">
          <div className="catalog__intro" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow__line" />
              Собственное производство
            </p>
            <h2 id="catalog-title">Наш ассортимент</h2>
            <p className="section__lead">
              Кофе собственного производства — для ценителей вкуса и настоящего
              качества.
            </p>
          </div>
          <div className="catalog__count" data-reveal data-reveal-delay="1">
            <Icon name="bean" size={20} />
            <span>
              <strong>{products.length}</strong>{' '}
              {plural(products.length, 'позиция', 'позиции', 'позиций')} в каталоге
            </span>
          </div>
        </div>

        <div className="catalog__toolbar" data-reveal>
          <div className="filters" role="group" aria-label="Фильтр ассортимента">
            {catalogFilters.map((item) => {
              const active = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`filter ${active ? 'is-active' : ''}`.trim()}
                  aria-pressed={active}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                  <span>{products.filter((product) => matches(product, item.id)).length}</span>
                </button>
              )
            })}
          </div>
          <p className="catalog__note">
            <Icon name="info" size={16} />
            {catalogNotes.grind}
          </p>
        </div>

        <p className="sr-only" aria-live="polite">
          Показано {visible.length} из {products.length} позиций
        </p>

        <div className="catalog__grid" key={filter}>
          {visible.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onDetails={onDetails}
              onAvailability={onAvailability}
            />
          ))}
        </div>

        <div className="catalog__help" data-reveal>
          <div className="catalog__help-copy">
            <span className="catalog__help-icon">
              <Icon name="sparkle" size={22} />
            </span>
            <p>
              <strong>{catalogNotes.help}</strong>
              <span>Без давления и лишних терминов — просто расскажем о кофе.</span>
            </p>
          </div>
          <button type="button" className="button button--primary" onClick={onHelp}>
            Помогите выбрать
            <Icon name="arrow-right" size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}
