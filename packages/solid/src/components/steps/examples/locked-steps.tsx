import { Steps } from '@ark-ui/solid/steps'
import { For, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/steps.module.css'

export const LockedSteps = () => {
  const [password, setPassword] = createSignal('')
  const [code, setCode] = createSignal('')
  const [verified, setVerified] = createSignal(false)

  const items = () => [
    { value: 'password', title: 'Confirm password', invalid: !password(), locked: verified() },
    { value: 'scan', title: 'Scan QR code', locked: verified() },
    { value: 'verify', title: 'Enter code', invalid: !/^\d{6}$/.test(code()), locked: verified() },
  ]

  return (
    <Steps.Root class={styles.Root} items={items()} linear>
      <Steps.List class={styles.List}>
        <For each={items()}>
          {(item, index) => (
            <Steps.Item class={styles.Item} value={item.value}>
              <Steps.Trigger class={styles.Trigger}>
                <Steps.Indicator class={styles.Indicator}>{index() + 1}</Steps.Indicator>
                <span>{item.title}</span>
              </Steps.Trigger>
              <Steps.Separator class={styles.Separator} />
            </Steps.Item>
          )}
        </For>
      </Steps.List>

      <Steps.Content class={styles.Content} value="password">
        <div class={field.Root}>
          <label class={field.Label} for="2fa-password">
            Password
          </label>
          <input
            id="2fa-password"
            type="password"
            class={field.Input}
            value={password()}
            onInput={(e) => setPassword(e.currentTarget.value)}
          />
        </div>
      </Steps.Content>

      <Steps.Content class={styles.Content} value="scan">
        Scan the QR code with your authenticator app.
      </Steps.Content>

      <Steps.Content class={styles.Content} value="verify">
        <div class={field.Root}>
          <label class={field.Label} for="2fa-code">
            6-digit code
          </label>
          <input
            id="2fa-code"
            inputmode="numeric"
            class={field.Input}
            value={code()}
            onInput={(e) => setCode(e.currentTarget.value)}
          />
        </div>
      </Steps.Content>

      <Steps.CompletedContent class={styles.CompletedContent}>
        Two-factor authentication is on. The earlier steps are locked.
      </Steps.CompletedContent>

      <div class={styles.Actions}>
        <Steps.PrevTrigger class={button.Root}>Back</Steps.PrevTrigger>
        <Steps.NextTrigger
          class={button.Root}
          data-variant="solid"
          onClick={() => /^\d{6}$/.test(code()) && setVerified(true)}
        >
          Next
        </Steps.NextTrigger>
      </div>
    </Steps.Root>
  )
}
