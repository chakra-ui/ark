import { CalendarDateTime, DateFormatter } from '@internationalized/date'
import { createElement, Calendar, ChevronLeft, ChevronRight } from 'lucide'

import type { DateValue } from '@zag-js/date-picker'

import '@ark-ui/web/date-picker'

import button from 'styles/button.module.css'

import styles from 'styles/date-picker.module.css'

const formatOptions: Intl.DateTimeFormatOptions = {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
}

const icon = (node: typeof Calendar) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const pad = (value: number) => String(value).padStart(2, '0')

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-date-picker class="${styles.Root}" close-on-select="false" default-value="2025-01-29T14:30">
    <ark-date-picker-label class="${styles.Label}">Date and time</ark-date-picker-label>
    <ark-date-picker-control class="${styles.Control}">
      <ark-date-picker-trigger>
        <button class="${button.Root}" style="width: 100%; justify-content: space-between">
          <ark-date-picker-value-text placeholder="Select date and time"></ark-date-picker-value-text>
          ${icon(Calendar)}
        </button>
      </ark-date-picker-trigger>
    </ark-date-picker-control>
    <ark-date-picker-positioner class="${styles.Positioner}">
      <ark-date-picker-content class="${styles.Content}">
        <ark-date-picker-view view="day" class="${styles.View}">
          <ark-date-picker-view-control class="${styles.ViewControl}">
            <ark-date-picker-prev-trigger><button class="${styles.PrevTrigger}">${icon(ChevronLeft)}</button></ark-date-picker-prev-trigger>
            <ark-date-picker-view-trigger><button class="${styles.ViewTrigger}"><ark-date-picker-range-text></ark-date-picker-range-text></button></ark-date-picker-view-trigger>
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
                      <ark-date-picker-table-cell-trigger class="${styles.TableCellTrigger}"></ark-date-picker-table-cell-trigger>
                    </ark-date-picker-table-cell>
                  </template>
                </ark-date-picker-table-row>
              </template>
            </ark-date-picker-table-body>
          </ark-date-picker-table>
          <input type="time" class="${styles.TimeInput}" />
        </ark-date-picker-view>
      </ark-date-picker-content>
    </ark-date-picker-positioner>
  </ark-date-picker>`
  const datePicker = root.querySelector('ark-date-picker')!
  const timeInput = root.querySelector<HTMLInputElement>('input[type="time"]')!
  datePicker.format = (date, { timeZone }) =>
    new DateFormatter('en-US', { ...formatOptions, timeZone }).format(date.toDate(timeZone))
  const sync = (value: DateValue[]) => {
    const date = value[0]
    timeInput.value = date && 'hour' in date ? `${pad(date.hour)}:${pad(date.minute)}` : ''
  }
  datePicker.addEventListener('valuechange', (event) => sync(event.detail.value))
  timeInput.addEventListener('change', () => {
    const api = datePicker.api
    if (!api || !timeInput.value) return
    const [hour, minute] = timeInput.value.split(':').map(Number)
    if (api.value[0]) api.setTime({ hour, minute })
    else api.setValue([new CalendarDateTime(2025, 1, 1, hour, minute)])
  })
  datePicker.ready.then(() => sync(datePicker.api?.value ?? []))
}
