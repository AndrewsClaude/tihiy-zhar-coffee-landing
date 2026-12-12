import { useId, useState } from 'react'
import { catalogNotes, type PackageId, type Product } from '../../config/site'
import { formatPrice } from '../../lib/format'
import { Icon } from '../ui/Icon'
import { Modal } from '../ui/Modal'

interface ProductModalProps {
  product: Product
  initialPackage: PackageId
  onClose: () => void
  onAvailability: (product: Product, packageId: PackageId) => void
}

export function ProductModal({
  product,
  initialPackage,
  onClose,
  onAvailability,
}: ProductModalProps) {
  const [selected, setSelected] = useState<PackageId>(initialPackage)
  const titleId = useId()
  const current =
    product.packages.find((item) => item.id === selected) ?? product.packages[0]

  return (
    <Modal onClose={onClose} labelledBy={titleId} className="product-modal">
      <div className="product-modal__grid">
        <div className="product-modal__media">
          <img
            src={product.image}
            alt={`Упаковка кофе «${product.name}»`}
            width={480}
            height={400}
            decoding="async"
          />
          <span className="product-modal__badge">{product.badge}</span>
          <span className="product-modal__origin">
            <Icon name="bean" size={16} />
            Собственное производство
          </span>
        </div>

        <div className="product-modal__body">
          <p className="eyebrow product-modal__eyebrow">Кофе в зёрнах</p>
          <h2 id={titleId}>{product.name}</h2>
          <p className="product-modal__profile">{product.profile}</p>

          <div className="product-modal__block">
            <h3>Подходит для приготовления</h3>
            <ul className="brew-chips">
              {product.brewing.map((method) => (
                <li key={method}>
                  <Icon name="check" size={14} />
                  {method}
                </li>
              ))}
            </ul>
          </div>

          <div className="product-modal__block">
            <div className="product-modal__block-head">
              <h3>Фасовка</h3>
              <span>{current.grams} г</span>
            </div>
            <div className="package-switch package-switch--large" role="group" aria-label="Выберите фасовку">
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
          </div>

          <div className="product-modal__price">
            <div>
              <span>Стоимость</span>
              <strong aria-live="polite">{formatPrice(current.price)}</strong>
            </div>
            <span className="product-modal__price-note">
              {catalogNotes.grind}
            </span>
          </div>

          <div className="product-modal__actions">
            <button
              type="button"
              className="button button--primary button--full"
              onClick={() => onAvailability(product, selected)}
            >
              Узнать о наличии
              <Icon name="arrow-right" size={18} />
            </button>
            <p>
              Оставьте контакт — уточним наличие, формат упаковки и возможность
              помола.
            </p>
          </div>
        </div>
      </div>
    </Modal>
  )
}
