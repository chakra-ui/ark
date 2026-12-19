import { Fieldset } from '@ark-ui/solid/fieldset'
import { RadioGroup } from '@ark-ui/solid/radio-group'
import { For, Show, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import fieldset from 'styles/fieldset.module.css'
import styles from 'styles/radio-group.module.css'

const lengths = [
  { value: '15', label: '15 min · quick question' },
  { value: '30', label: '30 min · product demo' },
  { value: '60', label: '60 min · onboarding session' },
]

export const WithForm = () => {
  const [invalid, setInvalid] = createSignal(false)
  const [booked, setBooked] = createSignal<string | null>(null)

  const handleSubmit = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault()
    const length = new FormData(event.currentTarget).get('length')
    setInvalid(!length)
    setBooked(length ? `Booked a ${length} min call` : null)
  }

  return (
    <form
      class="stack"
      novalidate
      onSubmit={handleSubmit}
      onReset={() => {
        setInvalid(false)
        setBooked(null)
      }}
    >
      <Fieldset.Root class={fieldset.Root} invalid={invalid()}>
        <Fieldset.Legend class={fieldset.Legend}>Meeting length</Fieldset.Legend>
        <RadioGroup.Root class={styles.Root} name="length" required onValueChange={() => setInvalid(false)}>
          <For each={lengths}>
            {(length) => (
              <RadioGroup.Item class={styles.Item} value={length.value}>
                <RadioGroup.ItemControl class={styles.ItemControl} />
                <RadioGroup.ItemText class={styles.ItemText}>{length.label}</RadioGroup.ItemText>
                <RadioGroup.ItemHiddenInput />
              </RadioGroup.Item>
            )}
          </For>
        </RadioGroup.Root>
        <Fieldset.ErrorText class={fieldset.ErrorText}>Choose how long you need.</Fieldset.ErrorText>
      </Fieldset.Root>
      <div class="hstack">
        <button class={button.Root} type="submit">
          Book call
        </button>
        <button class={button.Root} type="reset">
          Reset
        </button>
      </div>
      <Show when={booked()}>
        <output>{booked()}</output>
      </Show>
    </form>
  )
}
