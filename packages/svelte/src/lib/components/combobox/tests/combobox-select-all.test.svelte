<script lang="ts">
  import { Combobox, useListCollection } from '@ark-ui/svelte/combobox'

  const id = $props.id()
  const { collection, filter } = useListCollection({
    initialItems: ['bug', 'docs', 'docs: examples', 'feature'],
    filter: (text, query) => text.includes(query),
  })
</script>

<Combobox.Root
  {id}
  {collection}
  onInputValueChange={(details) => filter(details.inputValue)}
  closeOnSelect={false}
  multiple
>
  <Combobox.Label>Labels</Combobox.Label>
  <Combobox.Control>
    <Combobox.Input />
  </Combobox.Control>
  <Combobox.Positioner>
    <Combobox.Content>
      <Combobox.List>
        <Combobox.SelectAll>All labels</Combobox.SelectAll>
        {#each collection().items as item (item)}
          <Combobox.Item {item}>
            <Combobox.ItemText>{item}</Combobox.ItemText>
          </Combobox.Item>
        {/each}
      </Combobox.List>
    </Combobox.Content>
  </Combobox.Positioner>
  <Combobox.Context>
    {#snippet render(combobox)}
      <output data-testid="value">{combobox().value.join(',')}</output>
    {/snippet}
  </Combobox.Context>
</Combobox.Root>
