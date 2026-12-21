import { Fieldset } from '@ark-ui/solid/fieldset'
import { Switch } from '@ark-ui/solid/switch'
import { For, Show, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import fieldset from 'styles/fieldset.module.css'
import styles from 'styles/switch.module.css'

const channels = [
  { value: 'email', label: 'Email', defaultChecked: true },
  { value: 'push', label: 'Push notifications', defaultChecked: true },
  { value: 'sms', label: 'Text messages', defaultChecked: false },
]

export const WithForm = () => {
  const [saved, setSaved] = createSignal<string | null>(null)

  const handleSubmit = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault()
    const selected = new FormData(event.currentTarget).getAll('channel')
    setSaved(selected.length ? selected.join(', ') : 'nothing')
  }

  return (
    <form class="stack" onSubmit={handleSubmit} onReset={() => setSaved(null)}>
      <Fieldset.Root class={fieldset.Root}>
        <Fieldset.Legend class={fieldset.Legend}>Notify me by</Fieldset.Legend>
        <For each={channels}>
          {(channel) => (
            <Switch.Root
              class={styles.Root}
              name="channel"
              value={channel.value}
              defaultChecked={channel.defaultChecked}
            >
              <Switch.Control class={styles.Control}>
                <Switch.Thumb class={styles.Thumb} />
              </Switch.Control>
              <Switch.Label class={styles.Label}>{channel.label}</Switch.Label>
              <Switch.HiddenInput />
            </Switch.Root>
          )}
        </For>
      </Fieldset.Root>
      <div class="hstack">
        <button class={button.Root} type="submit">
          Save
        </button>
        <button class={button.Root} type="reset">
          Reset
        </button>
      </div>
      <Show when={saved()}>
        <output>Saved: {saved()}</output>
      </Show>
    </form>
  )
}
