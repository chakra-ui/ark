import { RadioGroup } from '@ark-ui/solid/radio-group'
import { For } from 'solid-js'
import styles from 'styles/radio-group.module.css'

export const ReadOnly = () => (
  <RadioGroup.Root class={styles.Root} defaultValue="yearly" readOnly>
    <RadioGroup.Label class={styles.Label}>Billing cycle (set by your admin)</RadioGroup.Label>
    <For each={['Monthly', 'Yearly']}>
      {(cycle) => (
        <RadioGroup.Item class={styles.Item} value={cycle.toLowerCase()}>
          <RadioGroup.ItemControl class={styles.ItemControl} />
          <RadioGroup.ItemText class={styles.ItemText}>{cycle}</RadioGroup.ItemText>
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      )}
    </For>
  </RadioGroup.Root>
)
