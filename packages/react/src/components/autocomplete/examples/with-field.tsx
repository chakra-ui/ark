import { Autocomplete, useListCollection } from '@ark-ui/react/autocomplete'
import { Field } from '@ark-ui/react/field'
import { useFilter } from '@ark-ui/react/locale'
import { useState } from 'react'
import field from 'styles/field.module.css'
import styles from 'styles/autocomplete.module.css'

export const WithField = () => {
  const [value, setValue] = useState('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Accounting', 'Design', 'Engineering', 'Legal', 'Marketing', 'Sales'],
    filter: contains,
  })

  return (
    <Field.Root className={field.Root} required invalid={value.trim() === ''}>
      <Autocomplete.Root
        className={styles.Root}
        collection={collection}
        value={value}
        onValueChange={(details) => {
          setValue(details.value)
          filter(details.value)
        }}
      >
        <Autocomplete.Label className={styles.Label}>Department</Autocomplete.Label>
        <Autocomplete.Control className={styles.Control}>
          <Autocomplete.Input className={styles.Input} placeholder="e.g. Design" />
        </Autocomplete.Control>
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
      </Autocomplete.Root>
      <Field.HelperText className={field.HelperText}>Pick a department or type your own</Field.HelperText>
      <Field.ErrorText className={field.ErrorText}>Department is required</Field.ErrorText>
    </Field.Root>
  )
}
