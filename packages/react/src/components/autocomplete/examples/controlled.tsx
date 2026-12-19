import { Autocomplete, useListCollection } from '@ark-ui/react/autocomplete'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import { XIcon } from 'lucide-react'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/autocomplete.module.css'

const languages = ['Go', 'JavaScript', 'Kotlin', 'Python', 'Ruby', 'Rust', 'Swift', 'TypeScript']

export const Controlled = () => {
  const [value, setValue] = useState('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: languages,
    filter: contains,
  })

  const updateValue = (nextValue: string) => {
    setValue(nextValue)
    filter(nextValue)
  }

  return (
    <div className="stack">
      <Autocomplete.Root
        className={styles.Root}
        collection={collection}
        value={value}
        onValueChange={(details) => updateValue(details.value)}
      >
        <Autocomplete.Label className={styles.Label}>Language</Autocomplete.Label>
        <Autocomplete.Control className={styles.Control}>
          <Autocomplete.Input className={styles.Input} placeholder="e.g. Rust" />
          <div className={styles.Indicators}>
            <Autocomplete.ClearTrigger className={styles.ClearTrigger}>
              <XIcon />
            </Autocomplete.ClearTrigger>
          </div>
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
      <output className={styles.Output}>Value: {value || 'empty'}</output>
      <button type="button" className={button.Root} onClick={() => updateValue('TypeScript')}>
        Set to TypeScript
      </button>
    </div>
  )
}
