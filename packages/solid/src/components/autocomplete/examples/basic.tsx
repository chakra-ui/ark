import { Autocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { ChevronDownIcon, XIcon } from 'lucide-solid'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/autocomplete.module.css'

export const Basic = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Apple', 'Banana', 'Blueberry', 'Cherry', 'Grape', 'Mango', 'Orange', 'Pineapple', 'Strawberry'],
    filter: contains,
  })

  return (
    <Autocomplete.Root class={styles.Root} collection={collection()} onValueChange={(details) => filter(details.value)}>
      <Autocomplete.Label class={styles.Label}>Fruit</Autocomplete.Label>
      <Autocomplete.Control class={styles.Control}>
        <Autocomplete.Input class={styles.Input} placeholder="e.g. Apple" />
        <div class={styles.Indicators}>
          <Autocomplete.ClearTrigger class={styles.ClearTrigger}>
            <XIcon />
          </Autocomplete.ClearTrigger>
          <Autocomplete.Trigger class={styles.Trigger}>
            <ChevronDownIcon />
          </Autocomplete.Trigger>
        </div>
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner class={styles.Positioner}>
          <Autocomplete.Content class={styles.Content}>
            <Autocomplete.Empty class={styles.Empty}>No fruits found</Autocomplete.Empty>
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
