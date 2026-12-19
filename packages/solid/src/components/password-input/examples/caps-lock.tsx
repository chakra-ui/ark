import { PasswordInput } from '@ark-ui/solid/password-input'
import { EyeIcon, EyeOffIcon } from 'lucide-solid'
import { Show } from 'solid-js'
import styles from 'styles/password-input.module.css'

export const CapsLock = () => (
  <PasswordInput.Root class={styles.Root}>
    <PasswordInput.Label class={styles.Label}>Password</PasswordInput.Label>
    <PasswordInput.Control class={styles.Control}>
      <PasswordInput.Input class={styles.Input} />
      <PasswordInput.VisibilityTrigger class={styles.VisibilityTrigger}>
        <PasswordInput.Indicator class={styles.Indicator} fallback={<EyeOffIcon />}>
          <EyeIcon />
        </PasswordInput.Indicator>
      </PasswordInput.VisibilityTrigger>
    </PasswordInput.Control>
    <PasswordInput.Context>
      {(passwordInput) => (
        <Show when={passwordInput().capsLock}>
          <span class={styles.CapsLockWarning}>Caps Lock is on</span>
        </Show>
      )}
    </PasswordInput.Context>
  </PasswordInput.Root>
)
