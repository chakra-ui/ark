import { TreeView, createTreeCollection } from '@ark-ui/solid/tree-view'
import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon } from 'lucide-solid'
import { For, Show, createMemo, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/tree-view.module.css'

export const MultipleSelection = () => {
  const [selected, setSelected] = createSignal<string[]>([])

  const files = createMemo(() =>
    selected().flatMap((value) => {
      const node = collection.findNode(value)
      return node && !node.children ? [node] : []
    }),
  )
  const totalSize = () => files().reduce((sum, file) => sum + (file.size ?? 0), 0)

  return (
    <TreeView.Root
      class={styles.Root}
      collection={collection}
      selectionMode="multiple"
      selectedValue={selected()}
      onSelectionChange={(details) => setSelected(details.selectedValue)}
      defaultExpandedValue={['brand', 'icons']}
    >
      <TreeView.Label class={styles.Label}>Brand assets</TreeView.Label>
      <TreeView.Tree class={styles.Tree}>
        <For each={collection.rootNode.children}>{(node, index) => <TreeNode node={node} indexPath={[index()]} />}</For>
      </TreeView.Tree>
      <div class={styles.SelectionBar} data-empty={files().length === 0 || undefined}>
        <span>
          {files().length === 0
            ? 'Shift or ⌘-click to pick files'
            : `${files().length} ${files().length === 1 ? 'file' : 'files'} · ${formatSize(totalSize())}`}
        </span>
        <button class={button.Root} disabled={files().length === 0} onClick={() => setSelected([])}>
          Clear
        </button>
      </div>
    </TreeView.Root>
  )
}

const TreeNode = (props: TreeView.NodeProviderProps<Asset>) => {
  return (
    <TreeView.NodeProvider node={props.node} indexPath={props.indexPath}>
      <TreeView.NodeContext>
        {(nodeState) => (
          <Show
            when={nodeState().isBranch}
            fallback={
              <TreeView.Node class={styles.Node}>
                <TreeView.Cell class={styles.Cell}>
                  <TreeView.NodeText class={styles.NodeText}>
                    <FileIcon />
                    {props.node.name}
                  </TreeView.NodeText>
                  <span class={styles.NodeMeta}>{formatSize(props.node.size ?? 0)}</span>
                </TreeView.Cell>
              </TreeView.Node>
            }
          >
            <TreeView.NodeGroup class={styles.NodeGroup}>
              <TreeView.Node class={styles.Node}>
                <TreeView.Cell class={styles.Cell}>
                  <TreeView.NodeExpandTrigger class={styles.NodeExpandTrigger}>
                    <TreeView.NodeIndicator type="expanded" class={styles.NodeIndicator}>
                      <ChevronRightIcon />
                    </TreeView.NodeIndicator>
                  </TreeView.NodeExpandTrigger>
                  <TreeView.NodeText class={styles.NodeText}>
                    {nodeState().expanded ? <FolderOpenIcon /> : <FolderIcon />}
                    {props.node.name}
                  </TreeView.NodeText>
                </TreeView.Cell>
              </TreeView.Node>
              <TreeView.NodeGroupContent class={styles.NodeGroupContent}>
                <TreeView.IndentGuide class={styles.IndentGuide} />
                <For each={props.node.children}>
                  {(child, index) => <TreeNode node={child} indexPath={[...props.indexPath, index()]} />}
                </For>
              </TreeView.NodeGroupContent>
            </TreeView.NodeGroup>
          </Show>
        )}
      </TreeView.NodeContext>
    </TreeView.NodeProvider>
  )
}

const formatSize = (bytes: number) =>
  bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`

interface Asset {
  id: string
  name: string
  size?: number
  children?: Asset[] | undefined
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
