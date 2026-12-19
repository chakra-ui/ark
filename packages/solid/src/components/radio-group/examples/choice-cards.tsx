import { RadioGroup } from '@ark-ui/solid/radio-group'
import { For } from 'solid-js'
import styles from 'styles/radio-group.module.css'

const sizes = [
  { value: 'small', name: 'Small', specs: '2 vCPU · 4 GB RAM', price: '$12/mo' },
  { value: 'medium', name: 'Medium', specs: '4 vCPU · 8 GB RAM', price: '$24/mo' },
  { value: 'large', name: 'Large', specs: '8 vCPU · 16 GB RAM', price: '$48/mo' },
]

export const ChoiceCards = () => (
  <RadioGroup.Root class={styles.Root} defaultValue="medium" name="server-size">
    <RadioGroup.Label class={styles.Label}>Server size</RadioGroup.Label>
    <div class={styles.Cards}>
      <For each={sizes}>
        {(size) => (
          <RadioGroup.Item class={styles.Card} value={size.value}>
            <span class={styles.CardBody}>
              <RadioGroup.ItemText class={styles.CardTitle}>{size.name}</RadioGroup.ItemText>
              <span class={styles.CardSpecs}>{size.specs}</span>
            </span>
            <span class={styles.CardPrice}>{size.price}</span>
            <RadioGroup.ItemControl class={styles.ItemControl} />
            <RadioGroup.ItemHiddenInput />
          </RadioGroup.Item>
        )}
      </For>
    </div>
  </RadioGroup.Root>
)
