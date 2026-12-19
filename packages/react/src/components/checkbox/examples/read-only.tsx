import { Checkbox } from '@ark-ui/react/checkbox'
import { CheckIcon } from 'lucide-react'
import styles from 'styles/checkbox.module.css'

export const ReadOnly = () => (
  <Checkbox.Root className={styles.Root} defaultChecked readOnly>
    <Checkbox.Control className={styles.Control}>
      <Checkbox.Indicator className={styles.Indicator}>
        <CheckIcon />
      </Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.Label className={styles.Label}>Email notifications</Checkbox.Label>
    <Checkbox.HiddenInput />
  </Checkbox.Root>
)
