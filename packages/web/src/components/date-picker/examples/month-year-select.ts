import { createElement, Calendar, ChevronLeft, ChevronRight } from 'lucide'

import '@ark-ui/web/date-picker'

import styles from 'styles/date-picker.module.css'

const icon = (node: typeof Calendar) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-date-picker class="${styles.Root}">
    <ark-date-picker-label class="${styles.Label}">Label</ark-date-picker-label>
    <ark-date-picker-control class="${styles.Control}">
      <ark-date-picker-input><input class="${styles.Input}" /></ark-date-picker-input>
      <ark-date-picker-trigger><button class="${styles.Trigger}">${icon(Calendar)}</button></ark-date-picker-trigger>
    </ark-date-picker-control>
    <ark-date-picker-positioner class="${styles.Positioner}">
      <ark-date-picker-content class="${styles.Content}">
        <ark-date-picker-view view="day" class="${styles.View}">
          <ark-date-picker-view-control class="${styles.ViewControl}">
            <div class="${styles.SelectGroup}">
              <ark-date-picker-month-select><select class="${styles.MonthSelect}"></select></ark-date-picker-month-select>
              <ark-date-picker-year-select><select class="${styles.YearSelect}"></select></ark-date-picker-year-select>
            </div>
            <div class="${styles.SelectGroup}">
              <ark-date-picker-prev-trigger><button class="${styles.PrevTrigger}">${icon(ChevronLeft)}</button></ark-date-picker-prev-trigger>
              <ark-date-picker-next-trigger><button class="${styles.NextTrigger}">${icon(ChevronRight)}</button></ark-date-picker-next-trigger>
            </div>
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
        </ark-date-picker-view>
      </ark-date-picker-content>
    </ark-date-picker-positioner>
  </ark-date-picker>`
}
