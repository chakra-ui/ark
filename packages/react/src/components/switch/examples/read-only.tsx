import { Switch } from '@ark-ui/react/switch'
import styles from 'styles/switch.module.css'

export const ReadOnly = () => (
  <Switch.Root className={styles.Root} defaultChecked readOnly>
    <Switch.Control className={styles.Control}>
      <Switch.Thumb className={styles.Thumb} />
    </Switch.Control>
    <Switch.Label className={styles.Label}>Two-factor authentication (required by your organization)</Switch.Label>
    <Switch.HiddenInput />
  </Switch.Root>
)
