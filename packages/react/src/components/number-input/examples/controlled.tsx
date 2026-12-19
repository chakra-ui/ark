import { NumberInput } from '@ark-ui/react/number-input'
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/number-input.module.css'

const pricePerSeat = 12
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export const Controlled = () => {
  const [seats, setSeats] = useState<number | null>(5)

  return (
    <div className="stack">
      <NumberInput.Root
        className={styles.Root}
        min={1}
        max={50}
        value={seats}
        onValueChange={(details) => setSeats(details.value)}
      >
        <NumberInput.Label className={styles.Label}>Seats</NumberInput.Label>
        <NumberInput.Control className={styles.Control}>
          <NumberInput.Input className={styles.Input} />
          <div className={styles.TriggerGroup}>
            <NumberInput.IncrementTrigger className={styles.IncrementTrigger}>
              <ChevronUpIcon />
            </NumberInput.IncrementTrigger>
            <NumberInput.DecrementTrigger className={styles.DecrementTrigger}>
              <ChevronDownIcon />
            </NumberInput.DecrementTrigger>
          </div>
        </NumberInput.Control>
      </NumberInput.Root>
      <output>Monthly total: {seats === null ? '—' : currency.format(seats * pricePerSeat)}</output>
      <button type="button" className={button.Root} onClick={() => setSeats(5)}>
        Reset to 5 seats
      </button>
    </div>
  )
}
