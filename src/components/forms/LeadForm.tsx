import { useId, useState, type ChangeEvent, type FormEvent } from 'react'
import { catalogNotes, formCopy, type PackageId, type Product } from '../../config/site'
import { formatPrice } from '../../lib/format'
import { isDemoMode, submitLead } from '../../lib/leads'
import { Icon } from '../ui/Icon'
import { Modal } from '../ui/Modal'

export type LeadRequest =
  | { type: 'retail'; product?: Product; packageId?: PackageId }
  | { type: 'wholesale' }

interface LeadFormProps {
  request: LeadRequest
  onClose: () => void
}

type FieldName = 'name' | 'contact' | 'company' | 'volume' | 'comment'
type Values = Record<FieldName, string>
type Errors = Partial<Record<Exclude<FieldName, 'comment'>, string>>

type Result = { kind: 'idle' | 'sending' | 'demo' | 'sent' } | { kind: 'error'; message: string }

const EMPTY: Values = { name: '', contact: '', company: '', volume: '', comment: '' }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const TELEGRAM_RE = /^@[a-zA-Z0-9_]{4,}$/
const TELEGRAM_URL_RE = /^https?:\/\/t\.me\/[a-zA-Z0-9_]{4,}$/

function isContactValid(value: string): boolean {
  if (EMAIL_RE.test(value) || TELEGRAM_RE.test(value) || TELEGRAM_URL_RE.test(value)) {
    return true
  }
  return value.replace(/\D/g, '').length >= 10
}

function validate(values: Values, isWholesale: boolean): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) {
    errors.name = 'Укажите имя — так мы поймём, как к вам обращаться.'
  }
  if (values.contact.trim().length === 0) {
    errors.contact = 'Оставьте телефон, e-mail или ник в Telegram для ответа.'
  } else if (!isContactValid(values.contact.trim())) {
    errors.contact = 'Проверьте контакт: нужен телефон, e-mail или ник в Telegram.'
  }
  if (isWholesale) {
    if (values.company.trim().length < 2) {
      errors.company = 'Укажите название компании или заведения.'
    }
    if (values.volume.trim().length < 2) {
      errors.volume = 'Укажите предполагаемый объём закупки, например «10 кг в месяц».'
    }
  }
  return errors
}

interface TextFieldProps {
  name: Exclude<FieldName, 'comment'>
  label: string
  value: string
  error?: string
  hint?: string
  placeholder: string
  autoComplete?: string
  maxLength?: number
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

function TextField({
  name,
  label,
  value,
  error,
  hint,
  placeholder,
  autoComplete,
  maxLength,
  onChange,
}: TextFieldProps) {
  const id = `lead-${name}`
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label} <span aria-hidden="true">*</span>
      </label>
      <input
        id={id}
        className={`field__input ${error ? 'is-invalid' : ''}`.trim()}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        required
      />
      {hint && (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function LeadForm({ request, onClose }: LeadFormProps) {
  const isWholesale = request.type === 'wholesale'
  const copy = isWholesale ? formCopy.wholesale : formCopy.retail
  const titleId = useId()

  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [result, setResult] = useState<Result>({ kind: 'idle' })
  /** Honeypot: люди это поле не видят и не заполняют. */
  const [website, setWebsite] = useState('')
  const [consent, setConsent] = useState(false)
  const [consentError, setConsentError] = useState<string | undefined>(undefined)

  const product = request.type === 'retail' ? request.product : undefined
  const packageId = request.type === 'retail' ? request.packageId : undefined
  const packageItem =
    product?.packages.find((item) => item.id === packageId) ?? product?.packages[0]

  function update(field: FieldName) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target
      setValues((prev) => ({ ...prev, [field]: value }))
      if (field !== 'comment') {
        setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
      }
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values, isWholesale)
    setErrors(nextErrors)
    setConsentError(consent ? undefined : 'Отметьте согласие на обработку данных — без него мы не можем принять обращение.')
    if (Object.keys(nextErrors).length > 0 || !consent) {
      setResult({ kind: 'idle' })
      return
    }

    setResult({ kind: 'sending' })

    const base = {
      name: values.name.trim(),
      contact: values.contact.trim(),
      comment: values.comment.trim() || undefined,
      consent: true,
      website: website.trim() || undefined,
    }

    const answer = isWholesale
      ? await submitLead({
          type: 'wholesale',
          ...base,
          company: values.company.trim(),
          volume: values.volume.trim(),
        })
      : await submitLead({
          type: 'retail',
          ...base,
          productId: product?.id,
          product: product?.name,
          packageLabel: packageItem?.label,
          price: packageItem?.price,
        })

    setResult(
      answer.status === 'error'
        ? { kind: 'error', message: answer.message ?? 'Не удалось отправить обращение. Попробуйте ещё раз.' }
        : { kind: answer.status },
    )
  }

  const isSending = result.kind === 'sending'
  const isDone = result.kind === 'demo' || result.kind === 'sent'
  const isDemoResult = result.kind === 'demo'

  return (
    <Modal onClose={onClose} labelledBy={titleId} className="lead-modal">
      {isDone ? (
        <div className="lead-success">
          <span className="lead-success__icon">
            <Icon name={isDemoResult ? 'info' : 'check'} size={26} />
          </span>
          <p className="eyebrow lead-success__eyebrow">
            {isDemoResult ? 'Демонстрационный режим' : 'Обращение передано'}
          </p>
          <h2 id={titleId}>
            {isDemoResult ? copy.demoTitle : copy.successTitle}
          </h2>
          <p>{isDemoResult ? copy.demoText : copy.successText}</p>

          {isDemoResult && (
            <p className="lead-success__demo">
              <Icon name="info" size={16} />
              {formCopy.demoNote}
            </p>
          )}

          {product && (
            <p className="lead-success__product">
              Товар в обращении: <strong>{product.name}</strong>, {packageItem?.label}
            </p>
          )}

          <button type="button" className="button button--primary button--full" onClick={onClose}>
            Понятно, закрыть
          </button>
        </div>
      ) : (
        <form className="lead-form" onSubmit={handleSubmit} noValidate>
          <header className="lead-form__head">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 id={titleId}>{copy.title}</h2>
            <p className="lead-form__description">{copy.description}</p>
          </header>

          {product && (
            <div className="lead-form__product">
              <img
                src={product.image}
                alt={`Упаковка кофе «${product.name}»`}
                width={480}
                height={400}
                loading="lazy"
                decoding="async"
              />
              <div>
                <strong>{product.name}</strong>
                <span>{product.profile}</span>
                <span className="lead-form__product-meta">
                  {packageItem?.label} · {formatPrice(packageItem?.price ?? 0)} · зерновой
                </span>
              </div>
            </div>
          )}

          <div className={`form-grid ${isWholesale ? 'form-grid--two' : ''}`}>
            <TextField
              name="name"
              label="Имя"
              value={values.name}
              error={errors.name}
              onChange={update('name')}
              autoComplete="name"
              maxLength={120}
              placeholder="Как к вам обращаться"
            />
            {isWholesale && (
              <TextField
                name="company"
                label="Компания или заведение"
                value={values.company}
                error={errors.company}
                onChange={update('company')}
                autoComplete="organization"
                maxLength={200}
                placeholder="Кофейня, ресторан, офис"
              />
            )}
            <TextField
              name="contact"
              label="Контакт для связи"
              value={values.contact}
              error={errors.contact}
              onChange={update('contact')}
              hint="Любой удобный способ: телефон, e-mail или Telegram."
              autoComplete="tel"
              maxLength={200}
              placeholder="Телефон, e-mail или @telegram"
            />
            {isWholesale && (
              <TextField
                name="volume"
                label="Объём закупки"
                value={values.volume}
                error={errors.volume}
                onChange={update('volume')}
                maxLength={120}
                placeholder="Например, 10 кг в месяц"
              />
            )}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="lead-comment">
              Комментарий <span className="field__optional">необязательно</span>
            </label>
            <textarea
              id="lead-comment"
              className="field__input field__textarea"
              value={values.comment}
              onChange={update('comment')}
              rows={3}
              maxLength={2000}
              placeholder={
                isWholesale
                  ? 'Какие позиции и форматы интересны, как часто нужны поставки'
                  : 'Что важно уточнить: наличие, помол, способ приготовления'
              }
            />
          </div>

          {/* Honeypot для ботов: скрыто от людей и скринридеров. */}
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="lead-website">Ваш сайт</label>
            <input
              id="lead-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          {product && <p className="lead-form__grind">{catalogNotes.grind}</p>}

          {result.kind === 'error' && (
            <p className="form-alert" role="alert">
              <Icon name="info" size={16} />
              {result.message}
            </p>
          )}

          <div className="lead-form__footer">
            <button type="submit" className="button button--primary button--full" disabled={isSending}>
              {isSending
                ? isDemoMode
                  ? 'Проверяем данные…'
                  : 'Отправляем…'
                : 'Отправить обращение'}
              {!isSending && <Icon name="arrow-right" size={18} />}
            </button>
            <label className={`lead-consent${consentError ? ' is-invalid' : ''}`}>
              <input
                type="checkbox"
                name="consent"
                checked={consent}
                onChange={(event) => {
                  setConsent(event.target.checked)
                  if (event.target.checked) setConsentError(undefined)
                }}
                aria-invalid={consentError ? true : undefined}
                aria-describedby={consentError ? 'lead-consent-error' : undefined}
                required
              />
              <span>{formCopy.consentNote}</span>
            </label>
            {consentError && (
              <p className="field__error" id="lead-consent-error" role="alert">
                {consentError}
              </p>
            )}
            {isDemoMode && <p className="lead-form__legal">{formCopy.demoNote}</p>}
          </div>
        </form>
      )}
    </Modal>
  )
}
