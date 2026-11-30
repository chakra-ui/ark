import {
  CalendarDate,
  type DateValue,
  getLocalTimeZone,
  parseAbsolute,
  parseDate,
  parseDateTime,
  parseZonedDateTime,
} from '@internationalized/date'

const offset = /(Z|[+-]\d{2}(:?\d{2})?)$/

export function parseDateValue(value: string | Date | DateValue, timeZone?: string): DateValue {
  if (value instanceof Date) return new CalendarDate(value.getFullYear(), value.getMonth() + 1, value.getDate())
  if (typeof value !== 'string') return value
  if (value.endsWith(']')) return parseZonedDateTime(value)
  if (!value.includes('T')) return parseDate(value)
  return offset.test(value) ? parseAbsolute(value, timeZone ?? getLocalTimeZone()) : parseDateTime(value)
}

export const parseDateValues = (values: (string | Date | DateValue)[], timeZone?: string) =>
  values.map((value) => parseDateValue(value, timeZone))

export function dateValuesOf(el: Element, name: string) {
  const value = el.getAttribute(name)
  if (!value) return undefined
  const timeZone = el.getAttribute('time-zone') ?? undefined
  return parseDateValues(
    value.split(',').map((item) => item.trim()),
    timeZone,
  )
}
