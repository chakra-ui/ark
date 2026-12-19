import { Steps } from '@ark-ui/react/steps'
import { useState } from 'react'
import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/steps.module.css'

export const LockedSteps = () => {
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [verified, setVerified] = useState(false)

  const items = [
    { value: 'password', title: 'Confirm password', invalid: !password, locked: verified },
    { value: 'scan', title: 'Scan QR code', locked: verified },
    { value: 'verify', title: 'Enter code', invalid: !/^\d{6}$/.test(code), locked: verified },
  ]

  return (
    <Steps.Root className={styles.Root} items={items} linear>
      <Steps.List className={styles.List}>
        {items.map((item, index) => (
          <Steps.Item className={styles.Item} key={item.value} value={item.value}>
            <Steps.Trigger className={styles.Trigger}>
              <Steps.Indicator className={styles.Indicator}>{index + 1}</Steps.Indicator>
              <span>{item.title}</span>
            </Steps.Trigger>
            <Steps.Separator className={styles.Separator} />
          </Steps.Item>
        ))}
      </Steps.List>

      <Steps.Content className={styles.Content} value="password">
        <div className={field.Root}>
          <label className={field.Label} htmlFor="2fa-password">
            Password
          </label>
          <input
            id="2fa-password"
            type="password"
            className={field.Input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </Steps.Content>

      <Steps.Content className={styles.Content} value="scan">
        Scan the QR code with your authenticator app.
      </Steps.Content>

      <Steps.Content className={styles.Content} value="verify">
        <div className={field.Root}>
          <label className={field.Label} htmlFor="2fa-code">
            6-digit code
          </label>
          <input
            id="2fa-code"
            inputMode="numeric"
            className={field.Input}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </div>
      </Steps.Content>

      <Steps.CompletedContent className={styles.CompletedContent}>
        Two-factor authentication is on. The earlier steps are locked.
      </Steps.CompletedContent>

      <div className={styles.Actions}>
        <Steps.PrevTrigger className={button.Root}>Back</Steps.PrevTrigger>
        <Steps.NextTrigger
          className={button.Root}
          data-variant="solid"
          onClick={() => /^\d{6}$/.test(code) && setVerified(true)}
        >
          Next
        </Steps.NextTrigger>
      </div>
    </Steps.Root>
  )
}
