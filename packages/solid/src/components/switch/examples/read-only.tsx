import { Switch } from '@ark-ui/solid/switch'
import styles from 'styles/switch.module.css'

export const ReadOnly = () => (
  <Switch.Root class={styles.Root} defaultChecked readOnly>
    <Switch.Control class={styles.Control}>
      <Switch.Thumb class={styles.Thumb} />
    </Switch.Control>
    <Switch.Label class={styles.Label}>Two-factor authentication (required by your organization)</Switch.Label>
    <Switch.HiddenInput />
  </Switch.Root>
)
