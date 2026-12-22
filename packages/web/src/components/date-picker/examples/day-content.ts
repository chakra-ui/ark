import { type DateValue, getLocalTimeZone, isWeekend, parseDate, today } from '@internationalized/date'
import { createElement, ChevronLeft, ChevronRight } from 'lucide'

import styles from 'styles/date-picker.module.css'

import '@ark-ui/web/date-picker'

const start = today(getLocalTimeZone())
const soldOut = [start.add({ days: 2 }), start.add({ days: 3 }), start.add({ days: 10 })]

const nightlyRate = (date: DateValue) => (isWeekend(date, 'en-US') ? 165 : 120)
const isSoldOut = (date: DateValue) => soldOut.some((day) => day.compare(date) === 0)

const formatDate = (date: DateValue) =>
  date.toDate(getLocalTimeZone()).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

const icon = (node: typeof ChevronLeft) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-date-picker class="${styles.Root}" inline selection-mode="range" min="${start.toString()}">
    <div class="${styles.Content}">
      <ark-date-picker-view view="day" class="${styles.View}">
        <ark-date-picker-view-control class="${styles.ViewControl}">
          <ark-date-picker-prev-trigger><button class="${styles.PrevTrigger}">${icon(ChevronLeft)}</button></ark-date-picker-prev-trigger>
          <ark-date-picker-range-text class="${styles.RangeText}"></ark-date-picker-range-text>
          <ark-date-picker-next-trigger><button class="${styles.NextTrigger}">${icon(ChevronRight)}</button></ark-date-picker-next-trigger>
        </ark-date-picker-view-control>
        <ark-date-picker-table class="${styles.Table}">
          <ark-date-picker-table-head>
            <ark-date-picker-table-row>
              <template><ark-date-picker-table-header class="${styles.TableHeader}"></ark-date-picker-table-header></template>
            </ark-date-picker-table-row>
          </ark-date-picker-table-head>
          <ark-date-picker-table-body>
            <template>
              <ark-date-picker-table-row>
                <template>
                  <ark-date-picker-table-cell class="${styles.TableCell}">
                    <ark-date-picker-table-cell-trigger class="${styles.TableCellTrigger} ${styles.PriceCellTrigger}">
                      <span data-day></span>
                      <span class="${styles.DayPrice}"></span>
                    </ark-date-picker-table-cell-trigger>
                  </ark-date-picker-table-cell>
                </template>
              </ark-date-picker-table-row>
            </template>
          </ark-date-picker-table-body>
        </ark-date-picker-table>
      </ark-date-picker-view>
      <div class="${styles.StaySummary}"><span>Pick a check-in date</span></div>
    </div>
  </ark-date-picker>`

  const datePicker = root.querySelector('ark-date-picker')!
  datePicker.unavailable = soldOut

  const fillCell = (trigger: HTMLElement) => {
    const value = trigger.getAttribute('data-value')
    if (!value) return
    const date = parseDate(value)
    trigger.querySelector('[data-day]')!.textContent = String(date.day)
    trigger.querySelector(`.${styles.DayPrice}`)!.textContent = isSoldOut(date) ? 'Full' : `$${nightlyRate(date)}`
  }

  const table = datePicker.querySelector('ark-date-picker-table-body')!
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.target instanceof HTMLElement && record.target.localName === 'ark-date-picker-table-cell-trigger') {
        fillCell(record.target)
      }
    }
  }).observe(table, { subtree: true, attributes: true, attributeFilter: ['data-value'] })
  table.querySelectorAll<HTMLElement>('ark-date-picker-table-cell-trigger').forEach(fillCell)

  const summary = datePicker.querySelector<HTMLElement>(`.${styles.StaySummary}`)!
  datePicker.addEventListener('valuechange', (event) => {
    const [checkIn, checkOut] = event.detail.value
    const nights = checkIn && checkOut ? checkOut.compare(checkIn) : 0
    if (nights === 0) {
      summary.innerHTML = `<span>${checkIn ? 'Pick a check-out date' : 'Pick a check-in date'}</span>`
      return
    }
    const total = Array.from({ length: nights }, (_, i) => nightlyRate(checkIn.add({ days: i }))).reduce(
      (sum, rate) => sum + rate,
      0,
    )
    summary.innerHTML = `<span>${formatDate(checkIn)} → ${formatDate(checkOut)} · ${nights} ${nights === 1 ? 'night' : 'nights'}</span><strong>$${total}</strong>`
  })
}
