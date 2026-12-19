import { Steps } from '@ark-ui/solid/steps'
import { For, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/steps.module.css'

export const ConditionalSteps = () => {
  const [usage, setUsage] = createSignal<'solo' | 'team'>('team')

  const items = () => [
    { value: 'usage', title: 'Usage' },
    { value: 'invite', title: 'Invite team', hidden: usage() === 'solo' },
    { value: 'finish', title: 'Finish' },
  ]

  return (
    <Steps.Root class={styles.Root} items={items()}>
      <Steps.Context>
        {(steps) => (
          <Steps.List class={styles.List}>
            <For each={steps().items}>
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
        )}
      </Steps.Context>

      <Steps.Content class={styles.Content} value="usage">
        <label>
          <input type="radio" name="usage" checked={usage() === 'team'} onChange={() => setUsage('team')} /> With my
          team
        </label>
        <label>
          <input type="radio" name="usage" checked={usage() === 'solo'} onChange={() => setUsage('solo')} /> Just me
        </label>
      </Steps.Content>

      <Steps.Content class={styles.Content} value="invite">
        Invite teammates by email.
      </Steps.Content>

      <Steps.Content class={styles.Content} value="finish">
        You're all set.
      </Steps.Content>

      <Steps.CompletedContent class={styles.CompletedContent}>Setup complete.</Steps.CompletedContent>

      <div class={styles.Actions}>
        <Steps.PrevTrigger class={button.Root}>Back</Steps.PrevTrigger>
        <Steps.NextTrigger class={button.Root} data-variant="solid">
          Next
        </Steps.NextTrigger>
      </div>
    </Steps.Root>
  )
}
