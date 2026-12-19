<script lang="ts">
  import { Autocomplete, useListCollection } from '@ark-ui/svelte/autocomplete'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import styles from 'styles/autocomplete.module.css'

  const resources = [
    { label: 'GitHub', href: 'https://github.com', value: 'github' },
    { label: 'MDN Web Docs', href: 'https://developer.mozilla.org', value: 'mdn' },
    { label: 'npm', href: 'https://www.npmjs.com', value: 'npm' },
    { label: 'React', href: 'https://react.dev', value: 'react' },
    { label: 'Stack Overflow', href: 'https://stackoverflow.com', value: 'stackoverflow' },
    { label: 'TypeScript', href: 'https://www.typescriptlang.org', value: 'typescript' },
  ]

  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: resources,
    filter: contains,
  })
</script>

<Autocomplete.Root class={styles.Root} {collection} onValueChange={(details) => filter(details.value)}>
  <Autocomplete.Label class={styles.Label}>Developer resources</Autocomplete.Label>
  <Autocomplete.Control class={styles.Control}>
    <Autocomplete.Input class={styles.Input} placeholder="e.g. GitHub" />
  </Autocomplete.Control>
  <Portal>
    <Autocomplete.Positioner class={styles.Positioner}>
      <Autocomplete.Content class={styles.Content}>
        <Autocomplete.List class={styles.List}>
          {#each collection().items as item (item.value)}
            <Autocomplete.Item class={styles.Item} {item}>
              {#snippet render(props)}
                <a {...props()} href={item.href}>
                  <Autocomplete.ItemText class={styles.ItemText}>{item.label}</Autocomplete.ItemText>
                </a>
              {/snippet}
            </Autocomplete.Item>
          {/each}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Positioner>
  </Portal>
</Autocomplete.Root>
