import { Autocomplete, createListCollection } from '@ark-ui/react/autocomplete'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import { useState } from 'react'
import styles from 'styles/autocomplete.module.css'

const modes: Autocomplete.Mode[] = ['list', 'both', 'inline', 'none']

const states = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware']

export const CompletionModes = () => {
  const [mode, setMode] = useState<Autocomplete.Mode>('both')
  const [value, setValue] = useState('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const filtered = mode === 'list' || mode === 'both'
  const collection = createListCollection({
    items: filtered ? states.filter((state) => contains(state, value)) : states,
  })

  return (
    <div className="stack">
      <fieldset className="hstack">
        <legend className={styles.Label}>Mode</legend>
        {modes.map((item) => (
          <label key={item} className="hstack">
            <input type="radio" name="mode" value={item} checked={mode === item} onChange={() => setMode(item)} />
            {item}
          </label>
        ))}
      </fieldset>
      <Autocomplete.Root
        className={styles.Root}
        collection={collection}
        mode={mode}
        value={value}
        onValueChange={(details) => setValue(details.value)}
      >
        <Autocomplete.Label className={styles.Label}>State</Autocomplete.Label>
        <Autocomplete.Control className={styles.Control}>
          <Autocomplete.Input className={styles.Input} placeholder="Type a, then use the arrow keys" />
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
    </div>
  )
}
