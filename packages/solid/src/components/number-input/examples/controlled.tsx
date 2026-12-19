import { NumberInput } from '@ark-ui/solid/number-input'
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-solid'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/number-input.module.css'

const pricePerSeat = 12
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export const Controlled = () => {
  const [seats, setSeats] = createSignal<number | null>(5)

  const total = () => {
    const value = seats()
    return value === null ? '—' : currency.format(value * pricePerSeat)
  }

  return (
    <div class="stack">
      <NumberInput.Root
        class={styles.Root}
        min={1}
        max={50}
        value={seats()}
        onValueChange={(details) => setSeats(details.value)}
      >
        <NumberInput.Label class={styles.Label}>Seats</NumberInput.Label>
        <NumberInput.Control class={styles.Control}>
          <NumberInput.Input class={styles.Input} />
          <div class={styles.TriggerGroup}>
            <NumberInput.IncrementTrigger class={styles.IncrementTrigger}>
              <ChevronUpIcon />
            </NumberInput.IncrementTrigger>
            <NumberInput.DecrementTrigger class={styles.DecrementTrigger}>
              <ChevronDownIcon />
            </NumberInput.DecrementTrigger>
          </div>
        </NumberInput.Control>
      </NumberInput.Root>
      <output>Monthly total: {total()}</output>
      <button type="button" class={button.Root} onClick={() => setSeats(5)}>
        Reset to 5 seats
      </button>
    </div>
  )
}
