import { Autocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { For, Show } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/autocomplete.module.css'

const produce = [
  { label: 'Apple', value: 'apple', type: 'Fruits' },
  { label: 'Banana', value: 'banana', type: 'Fruits' },
  { label: 'Orange', value: 'orange', type: 'Fruits' },
  { label: 'Carrot', value: 'carrot', type: 'Vegetables' },
  { label: 'Lettuce', value: 'lettuce', type: 'Vegetables' },
  { label: 'Spinach', value: 'spinach', type: 'Vegetables' },
  { label: 'Basil', value: 'basil', type: 'Herbs' },
  { label: 'Mint', value: 'mint', type: 'Herbs' },
]

export const Grouping = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: produce,
    filter: contains,
    groupBy: (item) => item.type,
  })

  return (
    <Autocomplete.Root class={styles.Root} collection={collection()} onValueChange={(details) => filter(details.value)}>
      <Autocomplete.Label class={styles.Label}>Produce</Autocomplete.Label>
      <Autocomplete.Control class={styles.Control}>
        <Autocomplete.Input class={styles.Input} placeholder="e.g. Basil" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner class={styles.Positioner}>
          <Autocomplete.Content class={styles.Content}>
            <Autocomplete.Empty class={styles.Empty}>No produce found</Autocomplete.Empty>
            <Autocomplete.List class={styles.List}>
              <For each={collection().group()}>
                {([type, group], index) => (
                  <>
                    <Show when={index() > 0}>
                      <Autocomplete.Separator class={styles.Separator} />
                    </Show>
                    <Autocomplete.ItemGroup class={styles.ItemGroup}>
                      <Autocomplete.ItemGroupLabel class={styles.ItemGroupLabel}>{type}</Autocomplete.ItemGroupLabel>
                      <For each={group}>
                        {(item) => (
                          <Autocomplete.Item class={styles.Item} item={item}>
                            <Autocomplete.ItemText class={styles.ItemText}>{item.label}</Autocomplete.ItemText>
                          </Autocomplete.Item>
                        )}
                      </For>
                    </Autocomplete.ItemGroup>
                  </>
                )}
              </For>
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Portal>
    </Autocomplete.Root>
  )
}
