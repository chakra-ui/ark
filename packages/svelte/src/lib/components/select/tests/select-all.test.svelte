<script lang="ts">
  import { Select, createListCollection } from '@ark-ui/svelte/select'

  let { multiple = true }: { multiple?: boolean } = $props()
  const items = ['React', 'Solid', 'Vue', 'Svelte']
  const collection = createListCollection({ items })
  const id = $props.id()
</script>

<Select.Root {id} {collection} {multiple} closeOnSelect={false}>
  <Select.Label>Framework</Select.Label>
  <Select.Control>
    <Select.Trigger>
      <Select.ValueText placeholder="Pick" />
    </Select.Trigger>
  </Select.Control>
  <Select.Positioner>
    <Select.Content>
      <Select.List>
        <Select.SelectAll>All frameworks</Select.SelectAll>
        {#each items as item (item)}
          <Select.Item {item}>
            <Select.ItemText>{item}</Select.ItemText>
          </Select.Item>
        {/each}
      </Select.List>
    </Select.Content>
  </Select.Positioner>
</Select.Root>
