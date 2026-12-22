<script lang="ts">
  import { Select, useListCollection } from '@ark-ui/svelte/select'

  let query = $state('')
  const id = $props.id()
  const { collection, filter } = useListCollection({
    initialItems: ['React', 'Solid', 'Vue', 'Svelte'],
    filter: (text, query) => text.toLowerCase().includes(query.toLowerCase()),
  })
</script>

<Select.Root {id} collection={collection()} popupType="dialog">
  <Select.Label>Framework</Select.Label>
  <Select.Control>
    <Select.Trigger>
      <Select.ValueText placeholder="Pick" />
    </Select.Trigger>
  </Select.Control>
  <Select.Positioner>
    <Select.Content>
      <Select.Input
        aria-label="Search"
        value={query}
        oninput={(event) => {
          query = event.currentTarget.value
          filter(query)
        }}
      />
      <Select.List>
        {#each collection().items as item (item)}
          <Select.Item {item}>
            <Select.ItemText>{item}</Select.ItemText>
          </Select.Item>
        {/each}
      </Select.List>
      <Select.Empty>No results</Select.Empty>
    </Select.Content>
  </Select.Positioner>
</Select.Root>
