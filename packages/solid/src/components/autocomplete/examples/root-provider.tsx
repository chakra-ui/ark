import { Autocomplete, useAutocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import styles from 'styles/autocomplete.module.css'

export const RootProvider = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Designer', 'Developer', 'Engineer', 'Manager', 'Product Owner', 'Researcher'],
    filter: contains,
  })

  const autocomplete = useAutocomplete({
    get collection() {
      return collection()
    },
    onValueChange(details) {
      filter(details.value)
    },
  })

  return (
    <div class="stack">
      <div class="hstack">
        <button type="button" class={button.Root} onClick={() => autocomplete().focus()}>
          Focus
        </button>
        <button type="button" class={button.Root} onClick={() => autocomplete().clearValue()}>
          Clear
        </button>
      </div>
      <Autocomplete.RootProvider class={styles.Root} value={autocomplete}>
        <Autocomplete.Label class={styles.Label}>Job title</Autocomplete.Label>
        <Autocomplete.Control class={styles.Control}>
          <Autocomplete.Input class={styles.Input} placeholder="e.g. Designer" />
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
      </Autocomplete.RootProvider>
    </div>
  )
}
