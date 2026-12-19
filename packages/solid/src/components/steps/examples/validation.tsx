import { Steps } from '@ark-ui/solid/steps'
import { useTimeout } from '@ark-ui/solid/timers'
import { For, Show, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/steps.module.css'

export const Validation = () => {
  const [name, setName] = createSignal('')
  const [region, setRegion] = createSignal('')
  const [touched, setTouched] = createSignal<string[]>([])
  const [status, setStatus] = createSignal<'idle' | 'saving' | 'saved'>('idle')
  const timeout = useTimeout()

  const createProject = () => {
    setStatus('saving')
    timeout.start(800, () => setStatus('saved'))
  }

  const errors = (): Record<string, string | undefined> => ({
    details: name().trim().length < 3 ? 'Name must be at least 3 characters' : undefined,
    region: region() ? undefined : 'Pick a region',
  })

  const items = () => [
    { value: 'details', title: 'Details', invalid: !!errors().details },
    { value: 'region', title: 'Region', invalid: !!errors().region },
    { value: 'review', title: 'Review' },
  ]

  const showError = (value: string) => touched().includes(value) && errors()[value]

  return (
    <Steps.Root
      class={styles.Root}
      items={items()}
      linear
      onComplete={createProject}
      onNavigationBlocked={(e) => {
        if (e.reason === 'invalid' && e.blockedBy) setTouched((prev) => [...prev, e.blockedBy as string])
      }}
    >
      <Steps.List class={styles.List}>
        <For each={items()}>
          {(item, index) => (
            <Steps.Item class={styles.Item} value={item.value}>
              <Steps.Trigger class={styles.Trigger}>
                <Steps.Indicator class={styles.Indicator}>{showError(item.value) ? '!' : index() + 1}</Steps.Indicator>
                <span>{item.title}</span>
              </Steps.Trigger>
              <Steps.Separator class={styles.Separator} />
            </Steps.Item>
          )}
        </For>
      </Steps.List>

      <Steps.Content class={styles.Content} value="details">
        <div class={field.Root} data-invalid={showError('details') ? '' : undefined}>
          <label class={field.Label} for="project-name">
            Project name
          </label>
          <input id="project-name" class={field.Input} value={name()} onInput={(e) => setName(e.currentTarget.value)} />
          <Show when={showError('details')}>
            <span class={field.ErrorText}>{errors().details}</span>
          </Show>
        </div>
      </Steps.Content>

      <Steps.Content class={styles.Content} value="region">
        <div class={field.Root} data-invalid={showError('region') ? '' : undefined}>
          <label class={field.Label} for="project-region">
            Region
          </label>
          <select
            id="project-region"
            class={field.Select}
            value={region()}
            onChange={(e) => setRegion(e.currentTarget.value)}
          >
            <option value="">Select a region</option>
            <option value="us-east">US East</option>
            <option value="eu-west">EU West</option>
          </select>
          <Show when={showError('region')}>
            <span class={field.ErrorText}>{errors().region}</span>
          </Show>
        </div>
      </Steps.Content>

      <Steps.Content class={styles.Content} value="review">
        Create <strong>{name()}</strong> in {region()}.
      </Steps.Content>

      <Steps.CompletedContent class={styles.CompletedContent}>
        {status() === 'saved' ? 'Project created.' : 'Creating project...'}
      </Steps.CompletedContent>

      <div class={styles.Actions}>
        <Steps.PrevTrigger class={button.Root}>Back</Steps.PrevTrigger>
        <Steps.NextTrigger class={button.Root} data-variant="solid">
          Next
        </Steps.NextTrigger>
      </div>
    </Steps.Root>
  )
}
