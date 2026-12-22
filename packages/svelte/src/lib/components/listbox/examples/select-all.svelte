<script lang="ts">
  import { Listbox, createListCollection } from '@ark-ui/svelte/listbox'
  import { CheckIcon, MinusIcon } from 'lucide-svelte'
  import styles from 'styles/listbox.module.css'

  const columns = createListCollection({
    items: [
      { label: 'Name', value: 'name' },
      { label: 'Email', value: 'email' },
      { label: 'Role', value: 'role' },
      { label: 'Team', value: 'team' },
      { label: 'Last active', value: 'last-active' },
      { label: 'Joined', value: 'joined' },
    ],
  })
</script>

<Listbox.Root
  class={styles.Root}
  collection={columns}
  defaultValue={['name', 'email', 'role']}
  selectionMode="multiple"
>
  <Listbox.Label class={styles.Label}>Visible columns</Listbox.Label>
  <Listbox.Content class={styles.Content}>
    <Listbox.List class={styles.List}>
      <Listbox.SelectAll class={styles.SelectAll}>
        <span class={styles.SelectAllCheck}>
          <CheckIcon class={styles.CheckMark} />
          <MinusIcon class={styles.MixedMark} />
        </span>
        All columns
        <Listbox.Context>
          {#snippet render(listbox)}
            <span class={styles.SelectAllCount}>{listbox().value.length} of {columns.size}</span>
          {/snippet}
        </Listbox.Context>
      </Listbox.SelectAll>
      {#each columns.items as item (item.value)}
        <Listbox.Item class={styles.Item} {item}>
          <Listbox.ItemText class={styles.ItemText}>{item.label}</Listbox.ItemText>
          <Listbox.ItemIndicator class={styles.ItemIndicator}>
            <CheckIcon />
          </Listbox.ItemIndicator>
        </Listbox.Item>
      {/each}
    </Listbox.List>
  </Listbox.Content>
</Listbox.Root>
