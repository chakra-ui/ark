import { Autocomplete, useListCollection } from '@ark-ui/react/autocomplete'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import { ChevronDownIcon, XIcon } from 'lucide-react'
import styles from 'styles/autocomplete.module.css'

export const Basic = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Apple', 'Banana', 'Blueberry', 'Cherry', 'Grape', 'Mango', 'Orange', 'Pineapple', 'Strawberry'],
    filter: contains,
  })

  return (
    <Autocomplete.Root
      className={styles.Root}
      collection={collection}
      onValueChange={(details) => filter(details.value)}
    >
      <Autocomplete.Label className={styles.Label}>Fruit</Autocomplete.Label>
      <Autocomplete.Control className={styles.Control}>
        <Autocomplete.Input className={styles.Input} placeholder="e.g. Apple" />
        <div className={styles.Indicators}>
          <Autocomplete.ClearTrigger className={styles.ClearTrigger}>
            <XIcon />
          </Autocomplete.ClearTrigger>
          <Autocomplete.Trigger className={styles.Trigger}>
            <ChevronDownIcon />
          </Autocomplete.Trigger>
        </div>
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner className={styles.Positioner}>
          <Autocomplete.Content className={styles.Content}>
            <Autocomplete.Empty className={styles.Empty}>No fruits found</Autocomplete.Empty>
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
