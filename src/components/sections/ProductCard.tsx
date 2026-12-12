import { useState } from 'react'
import { formatPrice } from '../../lib/format'
import type { PackageId, Product } from '../../config/site'
import { Icon } from '../ui/Icon'

interface ProductCardProps {
  product: Product
  onDetails: (product: Product, packageId: PackageId) => void
  onAvailability: (product: Product, packageId: PackageId) => void
  index: number
}

export function ProductCard({
  product,
  onDetails,
  onAvailability,
  index,
}: ProductCardProps) {
  const [selected, setSelected] = useState<PackageId>('250')
  const current =
    product.packages.find((item) => item.id === selected) ?? product.packages[0]

  return (
    <article
      className="product-card"
      style={{ animationDelay: `${Math.min(index * 45, 320)}ms` }}
    >
      <button
        type="button"
        className="product-card__media"
        onClick={() => onDetails(product, selected)}
        aria-label={`Подробнее о кофе «${product.name}»`}
      >
        <img
          src={product.image}
          alt={`Упаковка кофе «${product.name}»`}
          width={480}
          height={400}
          loading="lazy"
          decoding="async"
        />
        <span className="product-card__badge">{product.badge}</span>
        <span className="product-card__hover">
          Смотреть подробнее
          <Icon name="arrow-up-right" size={16} />
        </span>
      </button>

      <div className="product-card__body">
        <div className="product-card__head">
          <h3>{product.name}</h3>
          <p>{product.profile}</p>
        </div>

        <div className="package-switch" role="group" aria-label={`Фасовка ${product.name}`}>
          {product.packages.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === selected ? 'is-active' : ''}
              aria-pressed={item.id === selected}
              onClick={() => setSelected(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="product-card__bottom">
          <div className="product-card__price">
            <span>Цена</span>
            <strong aria-live="polite">{formatPrice(current.price)}</strong>
          </div>
          <button
            type="button"
            className="product-card__details"
            onClick={() => onDetails(product, selected)}
          >
            Подробнее
            <Icon name="arrow-right" size={16} />
          </button>
        </div>

        <button
          type="button"
          className="product-card__availability"
          onClick={() => onAvailability(product, selected)}
        >
          <span className="dot" aria-hidden="true" />
          Узнать о наличии
        </button>
      </div>
    </article>
  )
}
