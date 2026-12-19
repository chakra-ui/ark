import { Autocomplete, createListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { RotateCcwIcon, SearchIcon } from 'lucide-solid'
import { For, Show, createMemo, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/autocomplete.module.css'

const recent = ['react hooks', 'tailwind grid', 'web components']
const topics = [...recent, 'react server components', 'tailwind colors', 'vue router', 'web vitals']

export const RecentSearches = () => {
  const [value, setValue] = createSignal('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const showRecent = createMemo(() => value().trim() === '')
  const collection = createMemo(() =>
    createListCollection({
      items: showRecent() ? recent : topics.filter((topic) => contains(topic, value())),
    }),
  )

  return (
    <Autocomplete.Root
      class={styles.Root}
      collection={collection()}
      openOnClick
      value={value()}
      onValueChange={(details) => setValue(details.value)}
    >
      <Autocomplete.Label class={styles.Label}>Search docs</Autocomplete.Label>
      <Autocomplete.Control class={styles.Control}>
        <Autocomplete.Input class={styles.Input} type="search" placeholder="Search docs" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner class={styles.Positioner}>
          <Autocomplete.Content class={styles.Content}>
            <Autocomplete.Empty class={styles.Empty}>No topics found</Autocomplete.Empty>
            <Autocomplete.List class={styles.List}>
              <Autocomplete.ItemGroup class={styles.ItemGroup}>
                <Autocomplete.ItemGroupLabel class={styles.ItemGroupLabel}>
                  {showRecent() ? 'Recent searches' : 'Topics'}
                </Autocomplete.ItemGroupLabel>
                <For each={collection().items}>
                  {(item) => (
                    <Autocomplete.Item class={styles.Item} item={item}>
                      <Show when={showRecent()} fallback={<SearchIcon />}>
                        <RotateCcwIcon />
                      </Show>
                      <Autocomplete.ItemText class={styles.ItemText}>{item}</Autocomplete.ItemText>
                    </Autocomplete.Item>
                  )}
                </For>
              </Autocomplete.ItemGroup>
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Portal>
    </Autocomplete.Root>
  )
}
