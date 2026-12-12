/**
 * Отправка заявок с сайта.
 *
 * По умолчанию формы работают в демонстрационном режиме: данные проверяются,
 * но никуда не отправляются. Чтобы включить реальный приём заявок, задайте
 * VITE_LEADS_ENDPOINT (см. .env.example и docs/GOOGLE-SHEETS.md).
 *
 * Контракт приёмника:
 *   POST <VITE_LEADS_ENDPOINT>
 *   Content-Type: application/json (для обычного API)
 *              или text/plain;charset=utf-8 (для Google Apps Script)
 *   Тело — объект LeadSubmission (см. тип ниже).
 *   Ответ — JSON { ok: true } либо { ok: false, error: "..." }.
 *
 * Готовый приёмник для Google Таблиц — google-apps-script/Code.gs.
 *
 * Поля заявки специально плоские (name, contact, company, volume, product,
 * packageLabel, price, comment), чтобы их можно было без преобразований
 * разложить по столбцам таблицы.
 */

export type LeadType = 'retail' | 'wholesale'

export interface LeadBase {
  name: string
  contact: string
  comment?: string
  consent: boolean
  /** Honeypot: скрытое поле формы. Боты заполняют его, люди — нет. */
  website?: string
}

export interface RetailLead extends LeadBase {
  type: 'retail'
  productId?: string
  product?: string
  packageLabel?: string
  price?: number
}

export interface WholesaleLead extends LeadBase {
  type: 'wholesale'
  company: string
  volume: string
}

export type LeadPayload = RetailLead | WholesaleLead

export type LeadSubmission = LeadPayload & {
  id: string
  createdAt: string
  source: {
    page: string
    referrer: string
    site: string
  }
}

export interface SubmitResult {
  status: 'demo' | 'sent' | 'error'
  message?: string
}

export const leadsEndpoint = (import.meta.env.VITE_LEADS_ENDPOINT ?? '').trim()
export const isDemoMode = leadsEndpoint.length === 0

const REQUEST_TIMEOUT_MS = 12_000
const FALLBACK_ERROR =
  'Не удалось отправить обращение. Проверьте соединение и попробуйте ещё раз.'

function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `lead-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
}

/**
 * Google Apps Script не поддерживает CORS-preflight (OPTIONS), поэтому
 * запрос с Content-Type: application/json будет заблокирован браузером.
 * Для script.google.com отправляем «простой» запрос text/plain — тело
 * остаётся тем же JSON, а Apps Script читает его из e.postData.contents.
 */
function isAppsScriptEndpoint(url: string): boolean {
  return /^https:\/\/(script\.google\.com|script\.googleusercontent\.com)\//i.test(url)
}

function buildSubmission(payload: LeadPayload): LeadSubmission {
  const submission = {
    ...payload,
    id: createId(),
    createdAt: new Date().toISOString(),
    source: {
      page: typeof window !== 'undefined' ? window.location.href : '',
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      site: 'Тихий жар',
    },
  }
  return submission as LeadSubmission
}

function readServerError(body: unknown): string | undefined {
  if (!body || typeof body !== 'object') return undefined
  const error = (body as { error?: unknown }).error
  if (typeof error !== 'string') return undefined
  const message = error.trim()
  if (message.length === 0 || message.length > 300) return undefined
  return message
}

/**
 * Единая точка отправки заявок.
 */
export async function submitLead(payload: LeadPayload): Promise<SubmitResult> {
  // Honeypot заполнен — это бот. Показываем «успех», но ничего не отправляем.
  if (payload.website && payload.website.trim().length > 0) {
    return { status: 'sent' }
  }

  const submission = buildSubmission(payload)

  if (isDemoMode) {
    // Демонстрационный режим: заявка никуда не уходит.
    console.info(
      '[Тихий жар] Демо-режим: заявка не отправлена. Данные для проверки интеграции:',
      submission,
    )
    await new Promise((resolve) => window.setTimeout(resolve, 550))
    return { status: 'demo' }
  }

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(leadsEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': isAppsScriptEndpoint(leadsEndpoint)
          ? 'text/plain;charset=utf-8'
          : 'application/json',
      },
      body: JSON.stringify(submission),
      signal: controller.signal,
    })

    const text = await response.text()
    let body: unknown = null
    if (text) {
      try {
        body = JSON.parse(text)
      } catch {
        body = null
      }
    }

    if (!response.ok) {
      return {
        status: 'error',
        message: readServerError(body) ?? FALLBACK_ERROR,
      }
    }

    // Apps Script всегда отвечает HTTP 200, поэтому смотрим на поле ok.
    if (body && typeof body === 'object' && 'ok' in body) {
      const ok = (body as { ok?: unknown }).ok
      if (ok === false) {
        return {
          status: 'error',
          message: readServerError(body) ?? FALLBACK_ERROR,
        }
      }
    }

    return { status: 'sent' }
  } catch (error) {
    const isAbort = error instanceof DOMException && error.name === 'AbortError'
    return {
      status: 'error',
      message: isAbort
        ? 'Превышено время ожидания. Проверьте соединение и попробуйте ещё раз.'
        : FALLBACK_ERROR,
    }
  } finally {
    window.clearTimeout(timer)
  }
}
