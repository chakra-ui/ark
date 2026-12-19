import { Autocomplete, useListCollection } from '@ark-ui/react/autocomplete'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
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
    <Autocomplete.Root
      className={styles.Root}
      collection={collection}
      onValueChange={(details) => filter(details.value)}
    >
      <Autocomplete.Label className={styles.Label}>Developer resources</Autocomplete.Label>
      <Autocomplete.Control className={styles.Control}>
        <Autocomplete.Input className={styles.Input} placeholder="e.g. GitHub" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner className={styles.Positioner}>
          <Autocomplete.Content className={styles.Content}>
            <Autocomplete.List className={styles.List}>
              {collection.items.map((item) => (
                <Autocomplete.Item
                  className={styles.Item}
                  key={item.value}
                  item={item}
                  render={
                    <a href={item.href}>
                      <Autocomplete.ItemText className={styles.ItemText}>{item.label}</Autocomplete.ItemText>
                    </a>
                  }
                />
              ))}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Portal>
    </Autocomplete.Root>
  )
}
