<script lang="ts">
  import { CascadeSelect, createCascadeCollection } from '@ark-ui/svelte/cascade-select'

  const collection = createCascadeCollection({
    rootNode: { value: 'root', label: 'Root', children: [{ value: 'apple', label: 'Apple' }] },
  })
</script>

<CascadeSelect.Root {collection}>
  <CascadeSelect.Trigger>
    {#snippet render(props, state)}
      <button type="button" {...props()} data-testid="trigger">{state.open ? 'Open' : 'Closed'}</button>
    {/snippet}
  </CascadeSelect.Trigger>
  <CascadeSelect.Positioner>
    <CascadeSelect.Content>
      <CascadeSelect.List item={collection.rootNode} indexPath={[]} value={[]}>
        <CascadeSelect.Item item={collection.rootNode.children[0]} indexPath={[0]} value={['apple']}>
          {#snippet render(props, state)}
            <div {...props()}>{state.selected ? 'Apple (selected)' : 'Apple'}</div>
          {/snippet}
        </CascadeSelect.Item>
      </CascadeSelect.List>
    </CascadeSelect.Content>
  </CascadeSelect.Positioner>
</CascadeSelect.Root>
