import { Autocomplete, useListCollection } from '@ark-ui/react/autocomplete'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import { Fragment } from 'react'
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
    <Autocomplete.Root
      className={styles.Root}
      collection={collection}
      onValueChange={(details) => filter(details.value)}
    >
      <Autocomplete.Label className={styles.Label}>Produce</Autocomplete.Label>
      <Autocomplete.Control className={styles.Control}>
        <Autocomplete.Input className={styles.Input} placeholder="e.g. Basil" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner className={styles.Positioner}>
          <Autocomplete.Content className={styles.Content}>
            <Autocomplete.Empty className={styles.Empty}>No produce found</Autocomplete.Empty>
            <Autocomplete.List className={styles.List}>
              {collection.group().map(([type, group], index) => (
                <Fragment key={type}>
                  {index > 0 && <Autocomplete.Separator className={styles.Separator} />}
                  <Autocomplete.ItemGroup className={styles.ItemGroup}>
                    <Autocomplete.ItemGroupLabel className={styles.ItemGroupLabel}>{type}</Autocomplete.ItemGroupLabel>
                    {group.map((item) => (
                      <Autocomplete.Item className={styles.Item} key={item.value} item={item}>
                        <Autocomplete.ItemText className={styles.ItemText}>{item.label}</Autocomplete.ItemText>
                      </Autocomplete.Item>
                    ))}
                  </Autocomplete.ItemGroup>
                </Fragment>
              ))}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Portal>
    </Autocomplete.Root>
  )
}
