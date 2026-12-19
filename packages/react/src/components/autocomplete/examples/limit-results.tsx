import { Autocomplete, useListCollection } from '@ark-ui/react/autocomplete'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import { useState } from 'react'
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
  const [value, setValue] = useState('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: cities,
    limit: LIMIT,
    filter: contains,
  })

  const matches = cities.filter((city) => contains(city, value)).length
  const hidden = matches - collection.size

  return (
    <Autocomplete.Root
      className={styles.Root}
      collection={collection}
      value={value}
      onValueChange={(details) => {
        setValue(details.value)
        filter(details.value)
      }}
    >
      <Autocomplete.Label className={styles.Label}>City</Autocomplete.Label>
      <Autocomplete.Control className={styles.Control}>
        <Autocomplete.Input className={styles.Input} placeholder="e.g. San" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner className={styles.Positioner}>
          <Autocomplete.Content className={styles.Content}>
            <Autocomplete.Empty className={styles.Empty}>No cities found</Autocomplete.Empty>
            <Autocomplete.List className={styles.List}>
              {collection.items.map((item) => (
                <Autocomplete.Item className={styles.Item} key={item} item={item}>
                  <Autocomplete.ItemText className={styles.ItemText}>{item}</Autocomplete.ItemText>
                </Autocomplete.Item>
              ))}
            </Autocomplete.List>
            <Autocomplete.Status className={styles.Status}>
              {hidden > 0 && `${hidden} more ${hidden === 1 ? 'city' : 'cities'}. Keep typing to narrow it down.`}
            </Autocomplete.Status>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Portal>
    </Autocomplete.Root>
  )
}
