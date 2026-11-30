import { createElement, Calendar, ChevronLeft, ChevronRight } from 'lucide'

import '@ark-ui/web/date-input'
import '@ark-ui/web/date-picker'

import styles from 'styles/date-input.module.css'
import datePickerStyles from 'styles/date-picker.module.css'

const viewControl = /* html */ `
  <ark-date-picker-view-control class="${datePickerStyles.ViewControl}">
    <ark-date-picker-prev-trigger><button class="${datePickerStyles.PrevTrigger}">${createElement(ChevronLeft, { 'aria-hidden': 'true' }).outerHTML}</button></ark-date-picker-prev-trigger>
    <ark-date-picker-view-trigger><button class="${datePickerStyles.ViewTrigger}"><ark-date-picker-range-text></ark-date-picker-range-text></button></ark-date-picker-view-trigger>
    <ark-date-picker-next-trigger><button class="${datePickerStyles.NextTrigger}">${createElement(ChevronRight, { 'aria-hidden': 'true' }).outerHTML}</button></ark-date-picker-next-trigger>
  </ark-date-picker-view-control>`

const tableBody = /* html */ `
  <ark-date-picker-table-body>
    <template>
      <ark-date-picker-table-row>
        <template>
          <ark-date-picker-table-cell class="${datePickerStyles.TableCell}">
            <ark-date-picker-table-cell-trigger class="${datePickerStyles.TableCellTrigger}"></ark-date-picker-table-cell-trigger>
          </ark-date-picker-table-cell>
        </template>
      </ark-date-picker-table-row>
    </template>
  </ark-date-picker-table-body>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-date-input class="${styles.Root}" value="">
    <ark-date-input-label class="${styles.Label}">Date</ark-date-input-label>
    <ark-date-input-control class="${styles.Control}">
      <ark-date-picker class="${datePickerStyles.Root}">
        <ark-date-picker-control class="${datePickerStyles.Control}">
          <ark-date-input-segment-group class="${styles.SegmentGroup}">
            <template><ark-date-input-segment class="${styles.Segment}"></ark-date-input-segment></template>
          </ark-date-input-segment-group>
          <ark-date-picker-trigger><button class="${datePickerStyles.Trigger}">${createElement(Calendar, { 'aria-hidden': 'true' }).outerHTML}</button></ark-date-picker-trigger>
        </ark-date-picker-control>
        <ark-date-picker-positioner class="${datePickerStyles.Positioner}">
          <ark-date-picker-content class="${datePickerStyles.Content}">
            <ark-date-picker-view view="day" class="${datePickerStyles.View}">
              ${viewControl}
              <ark-date-picker-table class="${datePickerStyles.Table}">
                <ark-date-picker-table-head>
                  <ark-date-picker-table-row>
                    <template><ark-date-picker-table-header class="${datePickerStyles.TableHeader}"></ark-date-picker-table-header></template>
                  </ark-date-picker-table-row>
                </ark-date-picker-table-head>
                ${tableBody}
              </ark-date-picker-table>
            </ark-date-picker-view>
            <ark-date-picker-view view="month" class="${datePickerStyles.View}">
              ${viewControl}
              <ark-date-picker-table class="${datePickerStyles.Table}" columns="4" format="short">${tableBody}</ark-date-picker-table>
            </ark-date-picker-view>
            <ark-date-picker-view view="year" class="${datePickerStyles.View}">
              ${viewControl}
              <ark-date-picker-table class="${datePickerStyles.Table}" columns="4">${tableBody}</ark-date-picker-table>
            </ark-date-picker-view>
          </ark-date-picker-content>
        </ark-date-picker-positioner>
      </ark-date-picker>
    </ark-date-input-control>
    <ark-date-input-hidden-input></ark-date-input-hidden-input>
  </ark-date-input>`

  const dateInput = root.querySelector('ark-date-input')!
  const datePicker = root.querySelector('ark-date-picker')!
  const setValue = (value: string[]) => {
    datePicker.value = value
    dateInput.setAttribute('value', value.join(','))
  }
  dateInput.addEventListener('valuechange', (event) => setValue(event.detail.value.map(String)))
  datePicker.addEventListener('valuechange', (event) => setValue(event.detail.value.map(String)))
}
