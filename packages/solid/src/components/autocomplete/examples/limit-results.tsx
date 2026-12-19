import { Autocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { For, createMemo, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/autocomplete.module.css'

const LIMIT = 5

const cities = [
  'Austin',
  'Boston',
  'Charlotte',
  'Chicago',
  'Columbus',
  'Dallas',
  'Denver',
  'Fort Worth',
  'Houston',
  'Indianapolis',
  'Jacksonville',
  'Los Angeles',
  'New York',
  'Philadelphia',
  'Phoenix',
  'San Antonio',
  'San Diego',
  'San Francisco',
  'San Jose',
  'Seattle',
]

export const LimitResults = () => {
  const [value, setValue] = createSignal('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: cities,
    limit: LIMIT,
    filter: contains,
  })

  const hidden = createMemo(() => {
    const matches = cities.filter((city) => contains(city, value())).length
    return matches - collection().size
  })

  return (
    <Autocomplete.Root
      class={styles.Root}
      collection={collection()}
      value={value()}
      onValueChange={(details) => {
        setValue(details.value)
        filter(details.value)
      }}
    >
      <Autocomplete.Label class={styles.Label}>City</Autocomplete.Label>
      <Autocomplete.Control class={styles.Control}>
        <Autocomplete.Input class={styles.Input} placeholder="e.g. San" />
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
            <Autocomplete.Status class={styles.Status}>
              {hidden() > 0 && `${hidden()} more ${hidden() === 1 ? 'city' : 'cities'}. Keep typing to narrow it down.`}
            </Autocomplete.Status>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Portal>
    </Autocomplete.Root>
  )
}
