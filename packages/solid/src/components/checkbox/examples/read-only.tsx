import { Checkbox } from '@ark-ui/solid/checkbox'
import { CheckIcon } from 'lucide-solid'
import styles from 'styles/checkbox.module.css'

export const ReadOnly = () => (
  <Checkbox.Root class={styles.Root} defaultChecked readOnly>
    <Checkbox.Control class={styles.Control}>
      <Checkbox.Indicator class={styles.Indicator}>
        <CheckIcon />
      </Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.Label class={styles.Label}>Email notifications</Checkbox.Label>
    <Checkbox.HiddenInput />
  </Checkbox.Root>
)
