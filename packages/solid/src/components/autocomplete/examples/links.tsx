import { Autocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/autocomplete.module.css'

const resources = [
  { label: 'GitHub', href: 'https://github.com', value: 'github' },
  { label: 'MDN Web Docs', href: 'https://developer.mozilla.org', value: 'mdn' },
  { label: 'npm', href: 'https://www.npmjs.com', value: 'npm' },
  { label: 'React', href: 'https://react.dev', value: 'react' },
  { label: 'Stack Overflow', href: 'https://stackoverflow.com', value: 'stackoverflow' },
  { label: 'TypeScript', href: 'https://www.typescriptlang.org', value: 'typescript' },
]

export const Links = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: resources,
    filter: contains,
  })

  return (
    <Autocomplete.Root class={styles.Root} collection={collection()} onValueChange={(details) => filter(details.value)}>
      <Autocomplete.Label class={styles.Label}>Developer resources</Autocomplete.Label>
      <Autocomplete.Control class={styles.Control}>
        <Autocomplete.Input class={styles.Input} placeholder="e.g. GitHub" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner class={styles.Positioner}>
          <Autocomplete.Content class={styles.Content}>
            <Autocomplete.List class={styles.List}>
              <For each={collection().items}>
                {(item) => (
                  <Autocomplete.Item
                    class={styles.Item}
                    item={item}
                    render={(props) => <a href={item.href} {...props()} />}
                  >
                    <Autocomplete.ItemText class={styles.ItemText}>{item.label}</Autocomplete.ItemText>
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
