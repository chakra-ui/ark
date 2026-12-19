import { Autocomplete, createListCollection } from '@ark-ui/react/autocomplete'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import { HistoryIcon, SearchIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/autocomplete.module.css'

const recent = ['react hooks', 'tailwind grid', 'web components']
const topics = [...recent, 'react server components', 'tailwind colors', 'vue router', 'web vitals']

export const RecentSearches = () => {
  const [value, setValue] = useState('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const showRecent = value.trim() === ''
  const collection = createListCollection({
    items: showRecent ? recent : topics.filter((topic) => contains(topic, value)),
  })

  return (
    <Autocomplete.Root
      className={styles.Root}
      collection={collection}
      openOnClick
      value={value}
      onValueChange={(details) => setValue(details.value)}
    >
      <Autocomplete.Label className={styles.Label}>Search docs</Autocomplete.Label>
      <Autocomplete.Control className={styles.Control}>
        <Autocomplete.Input className={styles.Input} type="search" placeholder="Search docs" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner className={styles.Positioner}>
          <Autocomplete.Content className={styles.Content}>
            <Autocomplete.Empty className={styles.Empty}>No topics found</Autocomplete.Empty>
            <Autocomplete.List className={styles.List}>
              <Autocomplete.ItemGroup className={styles.ItemGroup}>
                <Autocomplete.ItemGroupLabel className={styles.ItemGroupLabel}>
                  {showRecent ? 'Recent searches' : 'Topics'}
                </Autocomplete.ItemGroupLabel>
                {collection.items.map((item) => (
                  <Autocomplete.Item className={styles.Item} key={item} item={item}>
                    {showRecent ? <HistoryIcon /> : <SearchIcon />}
                    <Autocomplete.ItemText className={styles.ItemText}>{item}</Autocomplete.ItemText>
                  </Autocomplete.Item>
                ))}
              </Autocomplete.ItemGroup>
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Portal>
    </Autocomplete.Root>
  )
}
