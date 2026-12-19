import { Autocomplete, useListCollection } from '@ark-ui/react/autocomplete'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import styles from 'styles/autocomplete.module.css'

export const Context = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Extra Small', 'Small', 'Medium', 'Large', 'Extra Large'],
    filter: contains,
  })

  return (
    <Autocomplete.Root
      className={styles.Root}
      collection={collection}
      onValueChange={(details) => filter(details.value)}
    >
      <Autocomplete.Label className={styles.Label}>Size</Autocomplete.Label>
      <Autocomplete.Control className={styles.Control}>
        <Autocomplete.Input className={styles.Input} placeholder="e.g. Medium" />
      </Autocomplete.Control>
      <Autocomplete.Context>
        {(autocomplete) => (
          <output className={styles.Output}>
            {autocomplete.open ? `${autocomplete.collection.size} suggestions` : 'Closed'} · Highlighted:{' '}
            {autocomplete.highlightedValue ?? 'none'}
          </output>
        )}
      </Autocomplete.Context>
      <Portal>
        <Autocomplete.Positioner className={styles.Positioner}>
          <Autocomplete.Content className={styles.Content}>
            <Autocomplete.List className={styles.List}>
              {collection.items.map((item) => (
                <Autocomplete.Item className={styles.Item} key={item} item={item}>
                  <Autocomplete.ItemText className={styles.ItemText}>{item}</Autocomplete.ItemText>
                </Autocomplete.Item>
              ))}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Portal>
    </Autocomplete.Root>
  )
}
