<script lang="ts">
  import { Listbox, createListCollection } from '@ark-ui/svelte/listbox'

  const collection = createListCollection({ items: ['Name', 'Email', 'Role'] })
  const id = $props.id()
</script>

<Listbox.Root {id} {collection} selectionMode="multiple" defaultValue={['Email']}>
  <Listbox.Label>Columns</Listbox.Label>
  <Listbox.Content>
    <Listbox.List>
      <Listbox.SelectAll>All columns</Listbox.SelectAll>
      {#each collection.items as item (item)}
        <Listbox.Item {item}>
          <Listbox.ItemText>{item}</Listbox.ItemText>
        </Listbox.Item>
      {/each}
    </Listbox.List>
  </Listbox.Content>
</Listbox.Root>
