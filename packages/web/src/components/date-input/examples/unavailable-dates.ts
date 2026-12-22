import { parseDate } from '@internationalized/date'

import '@ark-ui/web/date-input'

import field from 'styles/field.module.css'
import styles from 'styles/date-input.module.css'

const holidays = [parseDate('2026-12-25'), parseDate('2027-01-01')]

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-date-input class="${styles.Root}" default-value="2026-12-24">
    <ark-date-input-label class="${styles.Label}">Delivery date</ark-date-input-label>
    <ark-date-input-control class="${styles.Control}">
      <ark-date-input-segment-group class="${styles.SegmentGroup}">
        <template><ark-date-input-segment class="${styles.Segment}"></ark-date-input-segment></template>
      </ark-date-input-segment-group>
    </ark-date-input-control>
    <ark-date-input-hidden-input></ark-date-input-hidden-input>
    <span class="${field.HelperText}">Weekdays only, excluding public holidays.</span>
  </ark-date-input>`

  const dateInput = root.querySelector('ark-date-input')!
  const message = root.querySelector('span')!

  dateInput.unavailable = [{ weekday: [0, 6] }, ...holidays]

  const sync = () => {
    const invalid = dateInput.hasAttribute('data-invalid')
    message.className = invalid ? field.ErrorText : field.HelperText
    message.textContent = invalid
      ? 'We don’t deliver on weekends or public holidays.'
      : 'Weekdays only, excluding public holidays.'
  }

  new MutationObserver(sync).observe(dateInput, { attributeFilter: ['data-invalid'] })
}
