<script lang="ts">
  import { Combobox, useListCollection } from '@ark-ui/svelte/combobox'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import { CheckIcon, XIcon } from 'lucide-svelte'
  import styles from 'styles/combobox.module.css'

  const CHIP_LIMIT = 3

  interface Framework {
    label: string
    value: string
  }

  const frameworks: Framework[] = [
    { label: 'Angular', value: 'angular' },
    { label: 'Astro', value: 'astro' },
    { label: 'Ember', value: 'ember' },
    { label: 'Next.js', value: 'next' },
    { label: 'Nuxt', value: 'nuxt' },
    { label: 'Qwik', value: 'qwik' },
    { label: 'React', value: 'react' },
    { label: 'Remix', value: 'remix' },
    { label: 'Solid', value: 'solid' },
    { label: 'Svelte', value: 'svelte' },
    { label: 'Vue', value: 'vue' },
  ]

  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: frameworks,
    filter: contains,
  })
</script>

<Combobox.Root
  class={styles.Root}
  {collection}
  multiple
  defaultValue={['react', 'solid', 'svelte', 'vue']}
  onInputValueChange={(details) => filter(details.inputValue)}
>
  <Combobox.Label class={styles.Label}>Frameworks</Combobox.Label>
  <Combobox.Control class={styles.ChipControl}>
    <Combobox.ChipGroup class={styles.ChipGroup}>
      <Combobox.Context>
        {#snippet render(combobox)}
          {@const selected = combobox().selectedItems as Framework[]}
          {@const visible = selected.slice(0, CHIP_LIMIT)}
          {@const hidden = selected.length - visible.length}
          {#each visible as item (item.value)}
            <Combobox.Chip class={styles.Chip} {item}>
              {item.label}
              <Combobox.ChipRemoveTrigger class={styles.ChipRemoveTrigger}>
                <XIcon />
              </Combobox.ChipRemoveTrigger>
            </Combobox.Chip>
          {/each}
          {#if hidden > 0}
            <span class={styles.ChipOverflow}>+{hidden} more</span>
          {/if}
        {/snippet}
      </Combobox.Context>
    </Combobox.ChipGroup>
    <Combobox.Input
      class={styles.ChipInput}
      placeholder="Add a framework"
      {...{ 'aria-description': 'Press Backspace to select the last chip, then Backspace again to remove it' }}
    />
  </Combobox.Control>
  <Portal>
    <Combobox.Positioner class={styles.Positioner}>
      <Combobox.Content class={styles.Content}>
        <Combobox.Empty class={styles.Empty}>No frameworks found</Combobox.Empty>
        <Combobox.List class={styles.List}>
          {#each collection().items as item (item.value)}
            <Combobox.Item class={styles.Item} {item}>
              <Combobox.ItemText class={styles.ItemText}>{item.label}</Combobox.ItemText>
              <Combobox.ItemIndicator class={styles.ItemIndicator}>
                <CheckIcon />
              </Combobox.ItemIndicator>
            </Combobox.Item>
          {/each}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Positioner>
  </Portal>
</Combobox.Root>
