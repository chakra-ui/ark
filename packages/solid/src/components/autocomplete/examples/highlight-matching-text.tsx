import { Autocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { Highlight } from '@ark-ui/solid/highlight'
import { useFilter } from '@ark-ui/solid/locale'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/autocomplete.module.css'

export const HighlightMatchingText = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Alice Williams', 'Bob Johnson', 'Charlie Brown', 'Diana Ross', 'Jane Doe', 'John Smith'],
    filter: contains,
  })

  return (
    <Autocomplete.Root class={styles.Root} collection={collection()} onValueChange={(details) => filter(details.value)}>
      <Autocomplete.Label class={styles.Label}>Assignee</Autocomplete.Label>
      <Autocomplete.Control class={styles.Control}>
        <Autocomplete.Input class={styles.Input} placeholder="e.g. John" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner class={styles.Positioner}>
          <Autocomplete.Content class={styles.Content}>
            <Autocomplete.Empty class={styles.Empty}>No people found</Autocomplete.Empty>
            <Autocomplete.List class={styles.List}>
              <For each={collection().items}>
                {(item) => (
                  <Autocomplete.Item class={styles.Item} item={item}>
                    <Autocomplete.ItemText class={styles.ItemText}>
                      <Autocomplete.Context>
                        {(autocomplete) => <Highlight text={item} query={autocomplete().value} ignoreCase />}
                      </Autocomplete.Context>
                    </Autocomplete.ItemText>
                  </Autocomplete.Item>
                )}
              </For>
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Portal>
    </Autocomplete.Root>
  )
}
