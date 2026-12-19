import { Autocomplete, createListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { For, createMemo, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/autocomplete.module.css'

const modes: Autocomplete.Mode[] = ['list', 'both', 'inline', 'none']

const states = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware']

export const CompletionModes = () => {
  const [mode, setMode] = createSignal<Autocomplete.Mode>('both')
  const [value, setValue] = createSignal('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const collection = createMemo(() => {
    const filtered = mode() === 'list' || mode() === 'both'
    return createListCollection({
      items: filtered ? states.filter((state) => contains(state, value())) : states,
    })
  })

  return (
    <div class="stack">
      <fieldset class="hstack">
        <legend class={styles.Label}>Mode</legend>
        <For each={modes}>
          {(item) => (
            <label class="hstack">
              <input type="radio" name="mode" value={item} checked={mode() === item} onChange={() => setMode(item)} />
              {item}
            </label>
          )}
        </For>
      </fieldset>
      <Autocomplete.Root
        class={styles.Root}
        collection={collection()}
        mode={mode()}
        value={value()}
        onValueChange={(details) => setValue(details.value)}
      >
        <Autocomplete.Label class={styles.Label}>State</Autocomplete.Label>
        <Autocomplete.Control class={styles.Control}>
          <Autocomplete.Input class={styles.Input} placeholder="Type a, then use the arrow keys" />
        </Autocomplete.Control>
        <Portal>
          <Autocomplete.Positioner class={styles.Positioner}>
            <Autocomplete.Content class={styles.Content}>
              <Autocomplete.List class={styles.List}>
                <For each={collection().items}>
                  {(item) => (
                    <Autocomplete.Item class={styles.Item} item={item}>
                      <Autocomplete.ItemText class={styles.ItemText}>{item}</Autocomplete.ItemText>
                    </Autocomplete.Item>
                  )}
                </For>
              </Autocomplete.List>
            </Autocomplete.Content>
          </Autocomplete.Positioner>
        </Portal>
      </Autocomplete.Root>
    </div>
  )
}
