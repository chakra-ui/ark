import { createElement, ChevronUp, ChevronDown } from 'lucide'

import '@ark-ui/web/number-input'

import button from 'styles/button.module.css'
import styles from 'styles/number-input.module.css'

const icon = (node: typeof ChevronUp) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const pricePerSeat = 12
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <ark-number-input class="${styles.Root}" min="1" max="50" value="5">
      <ark-number-input-label class="${styles.Label}">Seats</ark-number-input-label>
      <ark-number-input-control class="${styles.Control}">
        <ark-number-input-input><input class="${styles.Input}" /></ark-number-input-input>
        <div class="${styles.TriggerGroup}">
          <ark-number-input-increment-trigger>
            <button class="${styles.IncrementTrigger}">${icon(ChevronUp)}</button>
          </ark-number-input-increment-trigger>
          <ark-number-input-decrement-trigger>
            <button class="${styles.DecrementTrigger}">${icon(ChevronDown)}</button>
          </ark-number-input-decrement-trigger>
        </div>
      </ark-number-input-control>
    </ark-number-input>
    <output></output>
    <button type="button" class="${button.Root}">Reset to 5 seats</button>
  </div>`

  const numberInput = root.querySelector('ark-number-input')!
  const output = root.querySelector('output')!
  const reset = root.querySelector<HTMLButtonElement>(`.${button.Root}`)!

  const setSeats = (seats: number | null) => {
    numberInput.setAttribute('value', seats === null ? '' : String(seats))
    output.textContent = `Monthly total: ${seats === null ? '—' : currency.format(seats * pricePerSeat)}`
  }

  setSeats(5)
  numberInput.addEventListener('valuechange', (event) => setSeats(event.detail.value))
  reset.addEventListener('click', () => setSeats(5))
}
