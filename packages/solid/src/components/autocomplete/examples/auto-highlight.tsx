import { Autocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/autocomplete.module.css'

export const AutoHighlight = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Amsterdam', 'Athens', 'Barcelona', 'Berlin', 'Brussels', 'Budapest', 'Lisbon', 'London'],
    filter: contains,
  })

  return (
    <Autocomplete.Root
      class={styles.Root}
      collection={collection()}
      autoHighlight
      onValueChange={(details) => filter(details.value)}
    >
      <Autocomplete.Label class={styles.Label}>City</Autocomplete.Label>
      <Autocomplete.Control class={styles.Control}>
        <Autocomplete.Input class={styles.Input} placeholder="Type, then press Enter" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner class={styles.Positioner}>
          <Autocomplete.Content class={styles.Content}>
            <Autocomplete.Empty class={styles.Empty}>No cities found</Autocomplete.Empty>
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
