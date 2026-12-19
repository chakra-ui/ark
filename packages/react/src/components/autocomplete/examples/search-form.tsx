import { Autocomplete, useListCollection } from '@ark-ui/react/autocomplete'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/autocomplete.module.css'

export const SearchForm = () => {
  const [submitted, setSubmitted] = useState<string | null>(null)
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['accessibility', 'animation', 'composition', 'forms', 'styling', 'testing', 'theming'],
    filter: contains,
  })

  return (
    <div className="stack">
      <form
        className={styles.Form}
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(String(new FormData(event.currentTarget).get('q') ?? ''))
        }}
      >
        <Autocomplete.Root
          className={styles.Root}
          collection={collection}
          name="q"
          submitOnSelect
          onValueChange={(details) => filter(details.value)}
        >
          <Autocomplete.Label className={styles.Label}>Search guides</Autocomplete.Label>
          <Autocomplete.Control className={styles.Control}>
            <Autocomplete.Input className={styles.Input} type="search" placeholder="e.g. forms" />
          </Autocomplete.Control>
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
        <button type="submit" className={button.Root}>
          Search
        </button>
      </form>
      <output className={styles.Output}>Searched for: {submitted ?? 'nothing yet'}</output>
    </div>
  )
}
