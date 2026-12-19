import { Autocomplete, createListCollection } from '@ark-ui/react/autocomplete'
import { useAsyncList } from '@ark-ui/react/collection'
import { Portal } from '@ark-ui/react/portal'
import { LoaderIcon } from 'lucide-react'
import { startTransition } from 'react'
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

  const collection = createListCollection({
    items: list.items,
    itemToString: (item) => item.name,
    itemToValue: (item) => item.name,
  })

  const getStatus = () => {
    if (list.isLoading) return 'Searching...'
    if (list.error) return list.error.message
    if (list.items.length > 0) return null
    return list.filter ? 'No packages found' : 'Start typing to search packages'
  }

  const status = getStatus()

  return (
    <Autocomplete.Root
      className={styles.Root}
      collection={collection}
      loading={list.isLoading}
      openOnChange
      onValueChange={(details) => {
        if (details.reason !== 'input-change') return
        startTransition(() => list.setFilter(details.value))
      }}
    >
      <Autocomplete.Label className={styles.Label}>Package</Autocomplete.Label>
      <Autocomplete.Control className={styles.Control}>
        <Autocomplete.Input className={styles.Input} placeholder="e.g. react" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner className={styles.Positioner}>
          <Autocomplete.Content className={styles.Content}>
            <Autocomplete.Status>
              {status && (
                <div className={styles.Status}>
                  {list.isLoading && <LoaderIcon className={styles.Spinner} />}
                  <span>{status}</span>
                </div>
              )}
            </Autocomplete.Status>
            <Autocomplete.List className={styles.List}>
              {collection.items.map((pkg) => (
                <Autocomplete.Item className={styles.Item} key={pkg.name} item={pkg}>
                  <Autocomplete.ItemText className={styles.ItemText}>
                    <span className={styles.ItemTitle}>{pkg.name}</span>
                    <span className={styles.ItemSubtitle}>{pkg.description}</span>
                  </Autocomplete.ItemText>
                </Autocomplete.Item>
              ))}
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
