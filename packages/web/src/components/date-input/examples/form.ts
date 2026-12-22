import { getLocalTimeZone, today } from '@internationalized/date'

import '@ark-ui/web/date-input'

import button from 'styles/button.module.css'
import styles from 'styles/date-input.module.css'

const now = today(getLocalTimeZone()).toString()

const field = (name: string, label: string, bound: string) => /* html */ `
  <ark-date-input class="${styles.Root}" name="${name}" required ${bound}="${now}">
    <ark-date-input-label class="${styles.Label}">${label}</ark-date-input-label>
    <ark-date-input-control class="${styles.Control}">
      <ark-date-input-segment-group class="${styles.SegmentGroup}">
        <template><ark-date-input-segment class="${styles.Segment}"></ark-date-input-segment></template>
      </ark-date-input-segment-group>
    </ark-date-input-control>
    <ark-date-input-hidden-input></ark-date-input-hidden-input>
  </ark-date-input>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <form class="${styles.Form}">
    ${field('birthDate', 'Date of birth', 'max')}
    ${field('passportExpiry', 'Passport expiry', 'min')}
    <div class="${styles.Actions}">
      <button class="${button.Root}" data-variant="solid" type="submit">Save traveler</button>
      <button class="${button.Root}" type="reset">Reset</button>
    </div>
    <output hidden></output>
  </form>`

  const form = root.querySelector('form')!
  const output = root.querySelector('output')!

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    output.textContent = JSON.stringify(Object.fromEntries(new FormData(form)))
    output.hidden = false
  })
  form.addEventListener('reset', () => {
    output.hidden = true
  })
}
