import { Autocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { Field } from '@ark-ui/solid/field'
import { useFilter } from '@ark-ui/solid/locale'
import { For, createSignal } from 'solid-js'
import field from 'styles/field.module.css'
import styles from 'styles/autocomplete.module.css'

export const WithField = () => {
  const [value, setValue] = createSignal('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Accounting', 'Design', 'Engineering', 'Legal', 'Marketing', 'Sales'],
    filter: contains,
  })

  return (
    <Field.Root class={field.Root} required invalid={value().trim() === ''}>
      <Autocomplete.Root
        class={styles.Root}
        collection={collection()}
        value={value()}
        onValueChange={(details) => {
          setValue(details.value)
          filter(details.value)
        }}
      >
        <Autocomplete.Label class={styles.Label}>Department</Autocomplete.Label>
        <Autocomplete.Control class={styles.Control}>
          <Autocomplete.Input class={styles.Input} placeholder="e.g. Design" />
        </Autocomplete.Control>
        <Autocomplete.Positioner class={styles.Positioner}>
          <Autocomplete.Content class={styles.Content}>
            <Autocomplete.List class={styles.List}>
              <For each={collection().items}>
                {(item) => (
                  <Autocomplete.Item class={styles.Item} item={item}>
                    <Autocomplete.ItemText class={styles.ItemText}>{item}</Autocomplete.ItemText>
                  </Autocomplete.Item>
                )}
              </For>
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Autocomplete.Root>
      <Field.HelperText class={field.HelperText}>Pick a department or type your own</Field.HelperText>
      <Field.ErrorText class={field.ErrorText}>Department is required</Field.ErrorText>
    </Field.Root>
  )
}
