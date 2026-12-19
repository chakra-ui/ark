import { Autocomplete, createListCollection } from '@ark-ui/solid/autocomplete'
import { useAsyncList } from '@ark-ui/solid/collection'
import { LoaderIcon } from 'lucide-solid'
import { For, Show, createMemo } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/autocomplete.module.css'

interface Package {
  name: string
  description: string
}

export const AsyncSearch = () => {
  const list = useAsyncList<Package>({
    async load({ filter, signal }) {
      if (!filter) return { items: [] }
      await new Promise((resolve) => setTimeout(resolve, 400))
      if (signal?.aborted) return { items: [] }
      const query = filter.toLowerCase()
      return { items: packages.filter((pkg) => pkg.name.includes(query)) }
    },
  })

  const collection = createMemo(() =>
    createListCollection({
      items: list().items,
      itemToString: (item) => item.name,
      itemToValue: (item) => item.name,
    }),
  )

  const status = createMemo(() => {
    if (list().isLoading) return 'Searching...'
    if (list().error) return list().error?.message
    if (list().items.length > 0) return null
    return list().filter ? 'No packages found' : 'Start typing to search packages'
  })

  return (
    <Autocomplete.Root
      class={styles.Root}
      collection={collection()}
      loading={list().isLoading}
      openOnChange
      onValueChange={(details) => {
        if (details.reason !== 'input-change') return
        list().setFilter(details.value)
      }}
    >
      <Autocomplete.Label class={styles.Label}>Package</Autocomplete.Label>
      <Autocomplete.Control class={styles.Control}>
        <Autocomplete.Input class={styles.Input} placeholder="e.g. react" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner class={styles.Positioner}>
          <Autocomplete.Content class={styles.Content}>
            <Autocomplete.Status>
              <Show when={status()}>
                <div class={styles.Status}>
                  <Show when={list().isLoading}>
                    <LoaderIcon class={styles.Spinner} />
                  </Show>
                  <span>{status()}</span>
                </div>
              </Show>
            </Autocomplete.Status>
            <Autocomplete.List class={styles.List}>
              <For each={collection().items}>
                {(pkg) => (
                  <Autocomplete.Item class={styles.Item} item={pkg}>
                    <Autocomplete.ItemText class={styles.ItemText}>
                      <span class={styles.ItemTitle}>{pkg.name}</span>
                      <span class={styles.ItemSubtitle}>{pkg.description}</span>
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

const packages: Package[] = [
  { name: 'react', description: 'Library for building user interfaces' },
  { name: 'react-dom', description: 'React package for working with the DOM' },
  { name: 'react-router', description: 'Declarative routing for React' },
  { name: 'redux', description: 'Predictable state container' },
  { name: 'solid-js', description: 'Fine-grained reactive UI library' },
  { name: 'svelte', description: 'Cybernetically enhanced web apps' },
  { name: 'vite', description: 'Next generation frontend tooling' },
  { name: 'vitest', description: 'Vite-native testing framework' },
  { name: 'vue', description: 'Progressive JavaScript framework' },
  { name: 'vue-router', description: 'Official router for Vue' },
  { name: 'zod', description: 'TypeScript-first schema validation' },
]
