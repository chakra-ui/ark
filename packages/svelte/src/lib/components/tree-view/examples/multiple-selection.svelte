<script lang="ts">
  import { TreeView, createTreeCollection } from '@ark-ui/svelte/tree-view'
  import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon } from 'lucide-svelte'
  import button from 'styles/button.module.css'
  import styles from 'styles/tree-view.module.css'

  interface Asset {
    id: string
    name: string
    size?: number
    children?: Asset[]
  }

  const collection = createTreeCollection<Asset>({
    nodeToValue: (node) => node.id,
    nodeToString: (node) => node.name,
    rootNode: {
      id: 'ROOT',
      name: '',
      children: [
        {
          id: 'brand',
          name: 'brand',
          children: [
            { id: 'brand/logo.svg', name: 'logo.svg', size: 12_400 },
            { id: 'brand/logo-dark.svg', name: 'logo-dark.svg', size: 12_600 },
            { id: 'brand/wordmark.png', name: 'wordmark.png', size: 84_000 },
          ],
        },
        {
          id: 'icons',
          name: 'icons',
          children: [
            { id: 'icons/arrow.svg', name: 'arrow.svg', size: 1_800 },
            { id: 'icons/check.svg', name: 'check.svg', size: 1_200 },
            { id: 'icons/close.svg', name: 'close.svg', size: 1_300 },
          ],
        },
        {
          id: 'illustrations',
          name: 'illustrations',
          children: [
            { id: 'illustrations/onboarding.png', name: 'onboarding.png', size: 1_240_000 },
            { id: 'illustrations/empty-state.png', name: 'empty-state.png', size: 640_000 },
          ],
        },
        { id: 'press-kit.zip', name: 'press-kit.zip', size: 18_400_000 },
      ],
    },
  })

  const formatSize = (bytes: number) =>
    bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`

  let selectedValue = $state<string[]>([])

  const files = $derived(
    selectedValue.flatMap((value) => {
      const node = collection.findNode(value)
      return node && !node.children ? [node] : []
    }),
  )
  const totalSize = $derived(files.reduce((sum, file) => sum + (file.size ?? 0), 0))
</script>

<TreeView.Root
  class={styles.Root}
  {collection}
  selectionMode="multiple"
  bind:selectedValue
  defaultExpandedValue={['brand', 'icons']}
>
  <TreeView.Label class={styles.Label}>Brand assets</TreeView.Label>
  <TreeView.Tree class={styles.Tree}>
    {#each collection.rootNode.children ?? [] as node, index (node.id)}
      {@render renderNode(node, [index])}
    {/each}
  </TreeView.Tree>
  <div class={styles.SelectionBar} data-empty={files.length === 0 || undefined}>
    <span>
      {files.length === 0
        ? 'Shift or ⌘-click to pick files'
        : `${files.length} ${files.length === 1 ? 'file' : 'files'} · ${formatSize(totalSize)}`}
    </span>
    <button class={button.Root} disabled={files.length === 0} onclick={() => (selectedValue = [])}>Clear</button>
  </div>
</TreeView.Root>

{#snippet renderNode(node: Asset, indexPath: number[])}
  <TreeView.NodeProvider {node} {indexPath}>
    <TreeView.NodeContext>
      {#snippet render(nodeState)}
        {#if node.children}
          <TreeView.NodeGroup class={styles.NodeGroup}>
            <TreeView.Node class={styles.Node}>
              <TreeView.Cell class={styles.Cell}>
                <TreeView.NodeExpandTrigger class={styles.NodeExpandTrigger}>
                  <TreeView.NodeIndicator type="expanded" class={styles.NodeIndicator}>
                    <ChevronRightIcon />
                  </TreeView.NodeIndicator>
                </TreeView.NodeExpandTrigger>
                <TreeView.NodeText class={styles.NodeText}>
                  {#if nodeState().expanded}
                    <FolderOpenIcon />
                  {:else}
                    <FolderIcon />
                  {/if}
                  {node.name}
                </TreeView.NodeText>
              </TreeView.Cell>
            </TreeView.Node>
            <TreeView.NodeGroupContent class={styles.NodeGroupContent}>
              <TreeView.IndentGuide class={styles.IndentGuide} />
              {#each node.children as child, index (child.id)}
                {@render renderNode(child, [...indexPath, index])}
              {/each}
            </TreeView.NodeGroupContent>
          </TreeView.NodeGroup>
        {:else}
          <TreeView.Node class={styles.Node}>
            <TreeView.Cell class={styles.Cell}>
              <TreeView.NodeText class={styles.NodeText}>
                <FileIcon />
                {node.name}
              </TreeView.NodeText>
              <span class={styles.NodeMeta}>{formatSize(node.size ?? 0)}</span>
            </TreeView.Cell>
          </TreeView.Node>
        {/if}
      {/snippet}
    </TreeView.NodeContext>
  </TreeView.NodeProvider>
{/snippet}
