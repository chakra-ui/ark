<script lang="ts">
  import { CascadeSelect, createCascadeCollection } from '../index.ts'

  const collection = createCascadeCollection({
    rootNode: {
      value: 'root',
      label: 'Root',
      children: [{ value: 'fruits', label: 'Fruits', children: [{ value: 'apple', label: 'Apple' }] }],
    },
  })

  let value = $state<string[][]>([])
  let open = $state(false)
  let highlightedValue = $state<string[]>([])
</script>

<CascadeSelect.Root {collection} bind:value bind:open bind:highlightedValue>
  <CascadeSelect.Label>Category</CascadeSelect.Label>
  <CascadeSelect.Trigger>
    <CascadeSelect.ValueText placeholder="Select" />
  </CascadeSelect.Trigger>
  <CascadeSelect.Positioner>
    <CascadeSelect.Content>
      <CascadeSelect.List item={collection.rootNode} indexPath={[]} value={[]}>
        <CascadeSelect.Item item={collection.rootNode.children[0]} indexPath={[0]} value={['fruits']}>
          <CascadeSelect.ItemText>Fruits</CascadeSelect.ItemText>
        </CascadeSelect.Item>
      </CascadeSelect.List>
      {#if open}
        <CascadeSelect.List item={collection.rootNode.children[0]} indexPath={[0]} value={['fruits']}>
          <CascadeSelect.Item
            item={collection.rootNode.children[0].children[0]}
            indexPath={[0, 0]}
            value={['fruits', 'apple']}
          >
            <CascadeSelect.ItemText>Apple</CascadeSelect.ItemText>
          </CascadeSelect.Item>
        </CascadeSelect.List>
      {/if}
    </CascadeSelect.Content>
  </CascadeSelect.Positioner>
</CascadeSelect.Root>
<output data-testid="value">{JSON.stringify(value)}</output>
<output data-testid="open">{String(open)}</output>
<output data-testid="highlighted">{JSON.stringify(highlightedValue)}</output>
<button type="button" onclick={() => (value = [['fruits', 'apple']])}>set</button>
