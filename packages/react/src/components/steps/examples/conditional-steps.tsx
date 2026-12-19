import { Steps } from '@ark-ui/react/steps'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/steps.module.css'

export const ConditionalSteps = () => {
  const [usage, setUsage] = useState<'solo' | 'team'>('team')

  const items = [
    { value: 'usage', title: 'Usage' },
    { value: 'invite', title: 'Invite team', hidden: usage === 'solo' },
    { value: 'finish', title: 'Finish' },
  ]

  return (
    <Steps.Root className={styles.Root} items={items}>
      <Steps.Context>
        {(steps) => (
          <Steps.List className={styles.List}>
            {steps.items.map((item, index) => (
              <Steps.Item className={styles.Item} key={item.value} value={item.value}>
                <Steps.Trigger className={styles.Trigger}>
                  <Steps.Indicator className={styles.Indicator}>{index + 1}</Steps.Indicator>
                  <span>{item.title}</span>
                </Steps.Trigger>
                <Steps.Separator className={styles.Separator} />
              </Steps.Item>
            ))}
          </Steps.List>
        )}
      </Steps.Context>

      <Steps.Content className={styles.Content} value="usage">
        <label>
          <input type="radio" name="usage" checked={usage === 'team'} onChange={() => setUsage('team')} /> With my team
        </label>
        <label>
          <input type="radio" name="usage" checked={usage === 'solo'} onChange={() => setUsage('solo')} /> Just me
        </label>
      </Steps.Content>

      <Steps.Content className={styles.Content} value="invite">
        Invite teammates by email.
      </Steps.Content>

      <Steps.Content className={styles.Content} value="finish">
        You're all set.
      </Steps.Content>

      <Steps.CompletedContent className={styles.CompletedContent}>Setup complete.</Steps.CompletedContent>

      <div className={styles.Actions}>
        <Steps.PrevTrigger className={button.Root}>Back</Steps.PrevTrigger>
        <Steps.NextTrigger className={button.Root} data-variant="solid">
          Next
        </Steps.NextTrigger>
      </div>
    </Steps.Root>
  )
}
