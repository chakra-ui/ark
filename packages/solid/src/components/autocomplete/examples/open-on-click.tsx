import { Autocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/autocomplete.module.css'

export const OpenOnClick = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Design', 'Engineering', 'Finance', 'Marketing', 'Operations', 'Sales', 'Support'],
    filter: contains,
  })

  return (
    <Autocomplete.Root
      class={styles.Root}
      collection={collection()}
      openOnClick
      onValueChange={(details) => filter(details.value)}
    >
      <Autocomplete.Label class={styles.Label}>Team</Autocomplete.Label>
      <Autocomplete.Control class={styles.Control}>
        <Autocomplete.Input class={styles.Input} placeholder="Click to see all teams" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner class={styles.Positioner}>
          <Autocomplete.Content class={styles.Content}>
            <Autocomplete.Empty class={styles.Empty}>No teams found</Autocomplete.Empty>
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
  )
}
