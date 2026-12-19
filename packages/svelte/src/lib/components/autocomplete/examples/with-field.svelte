<script lang="ts">
  import { Autocomplete, useListCollection } from '@ark-ui/svelte/autocomplete'
  import { Field } from '@ark-ui/svelte/field'
  import { useFilter } from '@ark-ui/svelte/locale'
  import field from 'styles/field.module.css'
  import styles from 'styles/autocomplete.module.css'

  let value = $state('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Accounting', 'Design', 'Engineering', 'Legal', 'Marketing', 'Sales'],
    filter: contains,
  })
</script>

<Field.Root class={field.Root} required invalid={value.trim() === ''}>
  <Autocomplete.Root class={styles.Root} {collection} bind:value onValueChange={(details) => filter(details.value)}>
    <Autocomplete.Label class={styles.Label}>Department</Autocomplete.Label>
    <Autocomplete.Control class={styles.Control}>
      <Autocomplete.Input class={styles.Input} placeholder="e.g. Design" />
    </Autocomplete.Control>
    <Autocomplete.Positioner class={styles.Positioner}>
      <Autocomplete.Content class={styles.Content}>
        <Autocomplete.List class={styles.List}>
          {#each collection().items as item (item)}
            <Autocomplete.Item class={styles.Item} {item}>
              <Autocomplete.ItemText class={styles.ItemText}>{item}</Autocomplete.ItemText>
            </Autocomplete.Item>
          {/each}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Positioner>
  </Autocomplete.Root>
  <Field.HelperText class={field.HelperText}>Pick a department or type your own</Field.HelperText>
  <Field.ErrorText class={field.ErrorText}>Department is required</Field.ErrorText>
</Field.Root>
