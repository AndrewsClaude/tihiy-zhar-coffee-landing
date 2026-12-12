/**
 * «Тихий жар» — приём заявок с сайта в Google Таблицу.
 *
 * Как это работает:
 *   1. Сайт отправляет POST с JSON-телом заявки на URL веб-приложения.
 *   2. Скрипт проверяет данные, добавляет строку на лист «Заявки»
 *      и (необязательно) присылает письмо владельцу.
 *   3. Ответ — JSON { ok: true, id: "..." } либо { ok: false, error: "..." }.
 *
 * Установка:
 *   • Откройте нужную Google Таблицу → Расширения → Apps Script.
 *   • Вставьте этот код в файл Code.gs, сохраните.
 *   • Разверните как веб-приложение: «Развернуть» → «Новый развёртывание» →
 *     тип «Веб-приложение»; «Запуск от имени» — Me (вас);
 *     «Доступ» — Anyone (все, у кого есть ссылка).
 *   • Скопируйте URL, оканчивающийся на /exec, и пропишите его на сайте
 *     в переменной VITE_LEADS_ENDPOINT (файл .env).
 *
 * Подробная пошаговая инструкция — docs/GOOGLE-SHEETS.md.
 */

/* ------------------------------------------------------------------ */
/*  Настройки                                                          */
/* ------------------------------------------------------------------ */

var CONFIG = {
  /** Имя листа, куда складываются заявки. Создаётся автоматически. */
  SHEET_NAME: 'Заявки',

  /** Часовой пояс для колонки «Дата и время». */
  TIME_ZONE: 'Europe/Moscow',

  /**
   * E-mail для уведомлений о новых заявках.
   * Можно оставить пустым и задать в «Настройки проекта → Свойства скрипта»
   * ключ NOTIFY_EMAIL. Если пусто — письма не отправляются.
   */
  NOTIFY_EMAIL: '',

  /** Сколько секунд помнить ID заявки, чтобы не записать дубль. */
  DEDUPE_SECONDS: 21600,

  /** Защита от флуда: не более N заявок в минуту на всё веб-приложение. */
  MAX_LEADS_PER_MINUTE: 30,
}

/** Колонки листа. Порядок важен: он же используется при записи строки. */
var HEADERS = [
  'Дата и время',
  'ID заявки',
  'Тип заявки',
  'Имя',
  'Компания',
  'Контакт',
  'Объём закупки',
  'Товар',
  'Фасовка',
  'Цена, ₽',
  'Комментарий',
  'Согласие',
  'Страница',
  'Источник',
  'Сайт',
  'Статус',
]

var STATUS_VALUES = ['Новая', 'В работе', 'Обработана', 'Отказ']

/* ------------------------------------------------------------------ */
/*  HTTP-обработчики                                                   */
/* ------------------------------------------------------------------ */

/**
 * GET нужен для быстрой проверки, что развёртывание работает:
 * откройте URL /exec в браузере — должен вернуться JSON со status: "ok".
 */
function doGet() {
  return jsonResponse({
    ok: true,
    status: 'ok',
    service: 'tihiy-zhar-leads',
    message: 'Веб-приложение принимает заявки методом POST.',
    time: Utilities.formatDate(new Date(), CONFIG.TIME_ZONE, 'dd.MM.yyyy HH:mm:ss'),
  })
}

/** Приём заявки с сайта. */
function doPost(e) {
  try {
    var payload = parsePayload(e)
    if (!payload) {
      return jsonResponse({ ok: false, error: 'Некорректный формат данных.' })
    }

    // Ловушка для ботов: скрытое поле должно оставаться пустым.
    if (payload.website) {
      return jsonResponse({ ok: true, skipped: true })
    }

    var validationError = validatePayload(payload)
    if (validationError) {
      return jsonResponse({ ok: false, error: validationError })
    }

    var id = cleanText(payload.id, 100) || Utilities.getUuid()
    var cache = CacheService.getScriptCache()

    // Дубль того же ID (двойной клик, повторная отправка) — не пишем дважды.
    if (cache.get('lead:' + id)) {
      return jsonResponse({ ok: true, duplicate: true, id: id })
    }

    // Простое ограничение частоты запросов.
    var minuteKey = 'rate:' + Math.floor(Date.now() / 60000)
    var minuteCount = Number(cache.get(minuteKey) || 0)
    if (minuteCount >= CONFIG.MAX_LEADS_PER_MINUTE) {
      return jsonResponse({
        ok: false,
        error: 'Слишком много заявок за короткое время. Попробуйте через минуту.',
      })
    }
    cache.put(minuteKey, String(minuteCount + 1), 120)

    var lock = LockService.getScriptLock()
    lock.waitLock(20000)
    try {
      var sheet = getSheet()
      sheet.appendRow(buildRow(payload, id))
      cache.put('lead:' + id, '1', CONFIG.DEDUPE_SECONDS)
    } finally {
      lock.releaseLock()
    }

    notifyOwner(payload, id)

    return jsonResponse({ ok: true, id: id })
  } catch (error) {
    Logger.log('Ошибка приёма заявки: ' + (error && error.stack ? error.stack : error))
    return jsonResponse({
      ok: false,
      error: 'Не удалось сохранить заявку. Попробуйте ещё раз.',
    })
  }
}

/* ------------------------------------------------------------------ */
/*  Разбор и проверка данных                                           */
/* ------------------------------------------------------------------ */

function parsePayload(e) {
  var raw = ''

  if (e && e.postData && e.postData.contents) {
    raw = e.postData.contents
  } else if (e && e.parameter && e.parameter.payload) {
    // Резервный вариант: application/x-www-form-urlencoded с полем payload.
    raw = e.parameter.payload
  }

  if (!raw) return null

  try {
    var data = JSON.parse(raw)
    return data && typeof data === 'object' ? data : null
  } catch (error) {
    return null
  }
}

function validatePayload(payload) {
  if (payload.type !== 'retail' && payload.type !== 'wholesale') {
    return 'Не указан тип заявки.'
  }
  if (cleanText(payload.name, 120).length < 2) {
    return 'Укажите имя.'
  }
  if (cleanText(payload.contact, 200).length < 2) {
    return 'Укажите контакт для связи.'
  }
  if (payload.consent !== true) {
    return 'Нужно согласие на обработку контактных данных.'
  }
  if (payload.type === 'wholesale') {
    if (cleanText(payload.company, 200).length < 2) {
      return 'Укажите компанию или заведение.'
    }
    if (cleanText(payload.volume, 120).length < 2) {
      return 'Укажите объём закупки.'
    }
  }
  return ''
}

/* ------------------------------------------------------------------ */
/*  Google Таблица                                                     */
/* ------------------------------------------------------------------ */

/**
 * Берёт таблицу, к которой привязан скрипт, либо таблицу по ID
 * из свойства SPREADSHEET_ID (для отдельного скрипта).
 */
function getSpreadsheet() {
  var id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID')
  if (id) return SpreadsheetApp.openById(id)

  var active = SpreadsheetApp.getActiveSpreadsheet()
  if (!active) {
    throw new Error(
      'Не найдена Google Таблица. Привяжите скрипт к таблице (Расширения → Apps Script) ' +
        'или задайте SPREADSHEET_ID в свойствах скрипта.'
    )
  }
  return active
}

function getSheet() {
  var spreadsheet = getSpreadsheet()
  var sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME)

  if (!sheet) {
    sheet = spreadsheet.insertSheet(CONFIG.SHEET_NAME)
  }
  if (sheet.getLastRow() === 0) {
    setupSheet(sheet)
  }
  return sheet
}

/**
 * Ручная проверка установки.
 * Выберите функцию setupSheetNow в редакторе Apps Script и нажмите «Выполнить»:
 * скрипт сразу создаст лист «Заявки» и напишет его имя в журнал.
 */
function setupSheetNow() {
  var sheet = getSheet()
  Logger.log('Лист «' + sheet.getName() + '» готов. Колонок: ' + HEADERS.length)
}

/** Заголовки, оформление и выпадающий список статусов. */
function setupSheet(sheet) {
  var headerRange = sheet.getRange(1, 1, 1, HEADERS.length)
  headerRange.setValues([HEADERS])
  headerRange
    .setFontWeight('bold')
    .setFontColor('#ffffff')
    .setBackground('#56382a')
    .setVerticalAlignment('middle')
    .setHorizontalAlignment('left')
  sheet.setRowHeight(1, 36)

  sheet.setFrozenRows(1)

  var widths = [145, 220, 95, 150, 170, 180, 150, 160, 90, 95, 280, 85, 260, 200, 120, 120]
  widths.forEach(function (width, index) {
    sheet.setColumnWidth(index + 1, width)
  })

  // Аккуратные границы и перенос текста для комментария.
  var dataRows = Math.max(sheet.getMaxRows() - 1, 1)
  sheet
    .getRange(2, 1, dataRows, HEADERS.length)
    .setVerticalAlignment('top')
  sheet.getRange(2, 11, dataRows, 1).setWrap(true)

  var statusColumn = HEADERS.indexOf('Статус') + 1
  var statusRange = sheet.getRange(2, statusColumn, dataRows, 1)
  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUS_VALUES, true)
    .setAllowInvalid(false)
    .build()
  statusRange.setDataValidation(rule)
}

/** Собирает строку в порядке HEADERS. */
function buildRow(payload, id) {
  var submittedAt = payload.createdAt ? new Date(payload.createdAt) : new Date()
  if (isNaN(submittedAt.getTime())) submittedAt = new Date()

  var typeLabel = payload.type === 'wholesale' ? 'Опт' : 'Розница'
  var price =
    payload.price === 0 || payload.price
      ? Number(payload.price)
      : ''
  if (price !== '' && !isFinite(price)) price = ''

  return [
    Utilities.formatDate(submittedAt, CONFIG.TIME_ZONE, 'dd.MM.yyyy HH:mm:ss'),
    id,
    typeLabel,
    cleanText(payload.name, 120),
    cleanText(payload.company, 200),
    cleanText(payload.contact, 200),
    cleanText(payload.volume, 120),
    cleanText(payload.product, 160),
    cleanText(payload.packageLabel, 60),
    price,
    cleanText(payload.comment, 2000),
    payload.consent === true ? 'Да' : 'Нет',
    cleanText(payload.source && payload.source.page, 500),
    cleanText(payload.source && payload.source.referrer, 500),
    cleanText(payload.source && payload.source.site, 120),
    'Новая',
  ]
}

/* ------------------------------------------------------------------ */
/*  Уведомление на e-mail (необязательно)                              */
/* ------------------------------------------------------------------ */

function notifyOwner(payload, id) {
  var email =
    CONFIG.NOTIFY_EMAIL ||
    PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL')
  email = cleanText(email, 300)
  if (!email) return

  try {
    var lines = [
      'Новая заявка с сайта «Тихий жар»',
      '',
      'Тип: ' + (payload.type === 'wholesale' ? 'Оптовое сотрудничество' : 'Розничный вопрос'),
      'Имя: ' + cleanText(payload.name, 120),
    ]

    if (payload.type === 'wholesale') {
      lines.push('Компания: ' + cleanText(payload.company, 200))
      lines.push('Объём закупки: ' + cleanText(payload.volume, 120))
    } else {
      if (payload.product) lines.push('Товар: ' + cleanText(payload.product, 160))
      if (payload.packageLabel) lines.push('Фасовка: ' + cleanText(payload.packageLabel, 60))
      if (payload.price !== undefined && payload.price !== null) {
        lines.push('Цена: ' + payload.price + ' ₽')
      }
    }

    lines.push('Контакт: ' + cleanText(payload.contact, 200))
    if (payload.comment) {
      lines.push('', 'Комментарий:', cleanText(payload.comment, 2000))
    }
    lines.push('', 'ID заявки: ' + id)
    if (payload.source && payload.source.page) {
      lines.push('Страница: ' + cleanText(payload.source.page, 500))
    }

    MailApp.sendEmail({
      to: email,
      subject: 'Новая заявка с сайта «Тихий жар»',
      body: lines.join('\n'),
    })
  } catch (error) {
    // Письмо не должно ломать сохранение заявки.
    Logger.log('Не удалось отправить уведомление: ' + error)
  }
}

/* ------------------------------------------------------------------ */
/*  Вспомогательные функции                                            */
/* ------------------------------------------------------------------ */

/** Убирает управляющие символы, обрезает строку и сохраняет переносы строк. */
function cleanText(value, maxLength) {
  if (value === null || value === undefined) return ''
  var text = String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ' ')
    .trim()
  if (maxLength && text.length > maxLength) {
    text = text.slice(0, maxLength)
  }
  return text
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  )
}
