import { Autocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { XIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import styles from 'styles/autocomplete.module.css'

const languages = ['Go', 'JavaScript', 'Kotlin', 'Python', 'Ruby', 'Rust', 'Swift', 'TypeScript']

export const Controlled = () => {
  const [value, setValue] = createSignal('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: languages,
    filter: contains,
  })

  const updateValue = (nextValue: string) => {
    setValue(nextValue)
    filter(nextValue)
  }

  return (
    <div class="stack">
      <Autocomplete.Root
        class={styles.Root}
        collection={collection()}
        value={value()}
        onValueChange={(details) => updateValue(details.value)}
      >
        <Autocomplete.Label class={styles.Label}>Language</Autocomplete.Label>
        <Autocomplete.Control class={styles.Control}>
          <Autocomplete.Input class={styles.Input} placeholder="e.g. Rust" />
          <div class={styles.Indicators}>
            <Autocomplete.ClearTrigger class={styles.ClearTrigger}>
              <XIcon />
            </Autocomplete.ClearTrigger>
          </div>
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
      <output class={styles.Output}>Value: {value() || 'empty'}</output>
      <button type="button" class={button.Root} onClick={() => updateValue('TypeScript')}>
        Set to TypeScript
      </button>
    </div>
  )
}
