import { createElement, ChevronRight, Folder, File } from 'lucide'

import { createTreeCollection } from '@ark-ui/web/tree-view'
import '@ark-ui/web/virtualizer'

import button from 'styles/button.module.css'
import styles from 'styles/tree-view.module.css'

interface Node {
  id: string
  name: string
  children?: Node[]
}

function generateLargeTree(): Node {
  const folders: Node[] = []
  for (let i = 0; i < 50; i++) {
    const children: Node[] = []
    for (let j = 0; j < 20; j++) {
      children.push({ id: `folder-${i}/file-${i}-${j}.ts`, name: `file-${i}-${j}.ts` })
    }
    folders.push({ id: `folder-${i}`, name: `folder-${i}`, children })
  }
  return {
    id: 'ROOT',
    name: '',
    children: folders,
  }
}

const collection = createTreeCollection<Node>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: generateLargeTree(),
})

const ROW_HEIGHT = 32

const icon = (node: typeof File) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-tree-view class="${styles.Root}">
      <ark-tree-view-label class="${styles.Label}">Virtualized Tree (0 visible nodes)</ark-tree-view-label>
      <div class="hstack">
        <button type="button" class="${button.Root}" data-action="collapse">Collapse all</button>
        <button type="button" class="${button.Root}" data-action="expand">Expand all</button>
      </div>
      <ark-tree-view-tree as-child manual>
        <ark-list-virtualizer class="${styles.Tree}" style="height: 400px" estimated-size="${ROW_HEIGHT}" overscan="10">
          <ark-list-virtualizer-content>
            <template>
              <ark-list-virtualizer-item as-child>
                <ark-tree-view-node class="${styles.Node}">
                  <ark-tree-view-cell class="${styles.Cell}">
                    <ark-tree-view-node-expand-trigger class="${styles.NodeExpandTrigger}">
                      <ark-tree-view-node-indicator type="expanded" class="${styles.NodeIndicator}">${icon(ChevronRight)}</ark-tree-view-node-indicator>
                    </ark-tree-view-node-expand-trigger>
                    <ark-tree-view-node-text class="${styles.NodeText}"></ark-tree-view-node-text>
                  </ark-tree-view-cell>
                </ark-tree-view-node>
              </ark-list-virtualizer-item>
            </template>
          </ark-list-virtualizer-content>
        </ark-list-virtualizer>
      </ark-tree-view-tree>
    </ark-tree-view>`

  const treeView = root.querySelector('ark-tree-view')!
  const label = root.querySelector('ark-tree-view-label')!
  const list = root.querySelector('ark-list-virtualizer')!
  let visibleNodes = treeView.getVisibleNodes()

  list.options = { indexToKey: (index) => visibleNodes[index].node.id }

  list.renderItem = (element, item) => {
    const { node, indexPath } = visibleNodes[item.index]
    const isBranch = collection.isBranchNode(node)
    element.setAttribute('value', node.id)
    element.querySelector<HTMLElement>('ark-tree-view-cell')!.style.paddingLeft = `${indexPath.length * 22}px`
    element.querySelector('ark-tree-view-node-expand-trigger')!.toggleAttribute('hidden', !isBranch)
    element.querySelector('ark-tree-view-node-text')!.innerHTML = `${icon(isBranch ? Folder : File)} ${node.name}`
  }

  const sync = () => {
    visibleNodes = treeView.getVisibleNodes()
    label.textContent = `Virtualized Tree (${visibleNodes.length} visible nodes)`
    list.count = visibleNodes.length
  }

  treeView.collection = collection
  treeView.scrollToIndexFn = ({ index }) => list.virtualizer?.scrollToIndex(index, { align: 'auto' })
  treeView.addEventListener('expandedchange', sync)
  treeView.ready.then(sync)

  root.querySelector('[data-action="collapse"]')!.addEventListener('click', () => treeView.collapse())
  root.querySelector('[data-action="expand"]')!.addEventListener('click', () => treeView.expand())
}
