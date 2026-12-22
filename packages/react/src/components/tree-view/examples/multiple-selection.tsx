import { TreeView, createTreeCollection } from '@ark-ui/react/tree-view'
import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon } from 'lucide-react'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/tree-view.module.css'

export const MultipleSelection = () => {
  const [selected, setSelected] = useState<string[]>([])

  const files = selected.flatMap((value) => {
    const node = collection.findNode(value)
    return node && !node.children ? [node] : []
  })
  const totalSize = files.reduce((sum, file) => sum + (file.size ?? 0), 0)

  return (
    <TreeView.Root
      className={styles.Root}
      collection={collection}
      selectionMode="multiple"
      selectedValue={selected}
      onSelectionChange={(details) => setSelected(details.selectedValue)}
      defaultExpandedValue={['brand', 'icons']}
    >
      <TreeView.Label className={styles.Label}>Brand assets</TreeView.Label>
      <TreeView.Tree className={styles.Tree}>
        {collection.rootNode.children?.map((node, index) => (
          <TreeNode key={node.id} node={node} indexPath={[index]} />
        ))}
      </TreeView.Tree>
      <div className={styles.SelectionBar} data-empty={files.length === 0 || undefined}>
        <span>
          {files.length === 0
            ? 'Shift or ⌘-click to pick files'
            : `${files.length} ${files.length === 1 ? 'file' : 'files'} · ${formatSize(totalSize)}`}
        </span>
        <button className={button.Root} disabled={files.length === 0} onClick={() => setSelected([])}>
          Clear
        </button>
      </div>
    </TreeView.Root>
  )
}

const TreeNode = (props: TreeView.NodeProviderProps<Asset>) => {
  const { node, indexPath } = props
  return (
    <TreeView.NodeProvider key={node.id} node={node} indexPath={indexPath}>
      <TreeView.NodeContext>
        {(nodeState) =>
          nodeState.isBranch ? (
            <TreeView.NodeGroup className={styles.NodeGroup}>
              <TreeView.Node className={styles.Node}>
                <TreeView.Cell className={styles.Cell}>
                  <TreeView.NodeExpandTrigger className={styles.NodeExpandTrigger}>
                    <TreeView.NodeIndicator type="expanded" className={styles.NodeIndicator}>
                      <ChevronRightIcon />
                    </TreeView.NodeIndicator>
                  </TreeView.NodeExpandTrigger>
                  <TreeView.NodeText className={styles.NodeText}>
                    {nodeState.expanded ? <FolderOpenIcon /> : <FolderIcon />}
                    {node.name}
                  </TreeView.NodeText>
                </TreeView.Cell>
              </TreeView.Node>
              <TreeView.NodeGroupContent className={styles.NodeGroupContent}>
                <TreeView.IndentGuide className={styles.IndentGuide} />
                {node.children?.map((child, index) => (
                  <TreeNode key={child.id} node={child} indexPath={[...indexPath, index]} />
                ))}
              </TreeView.NodeGroupContent>
            </TreeView.NodeGroup>
          ) : (
            <TreeView.Node className={styles.Node}>
              <TreeView.Cell className={styles.Cell}>
                <TreeView.NodeText className={styles.NodeText}>
                  <FileIcon />
                  {node.name}
                </TreeView.NodeText>
                <span className={styles.NodeMeta}>{formatSize(node.size ?? 0)}</span>
              </TreeView.Cell>
            </TreeView.Node>
          )
        }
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
