import { Autocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/autocomplete.module.css'

export const Context = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Extra Small', 'Small', 'Medium', 'Large', 'Extra Large'],
    filter: contains,
  })

  return (
    <Autocomplete.Root class={styles.Root} collection={collection()} onValueChange={(details) => filter(details.value)}>
      <Autocomplete.Label class={styles.Label}>Size</Autocomplete.Label>
      <Autocomplete.Control class={styles.Control}>
        <Autocomplete.Input class={styles.Input} placeholder="e.g. Medium" />
      </Autocomplete.Control>
      <Autocomplete.Context>
        {(autocomplete) => (
          <output class={styles.Output}>
            {autocomplete().open ? `${autocomplete().collection.size} suggestions` : 'Closed'} · Highlighted:{' '}
            {autocomplete().highlightedValue ?? 'none'}
          </output>
        )}
      </Autocomplete.Context>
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
  )
}
