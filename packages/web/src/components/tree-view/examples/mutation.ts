import { createElement, ChevronRight, Plus, Trash } from 'lucide'

import { createTreeCollection } from '@ark-ui/web/tree-view'

import styles from 'styles/tree-view.module.css'

interface Node {
  id: string
  name: string
  children?: Node[]
}

const icon = (node: typeof Plus) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const removeAction = /* html */ `<button class="${styles.Action}" data-action="remove" aria-label="Remove">${icon(Trash)}</button>`

const addAction = /* html */ `<button class="${styles.Action}" data-action="add" aria-label="Add file">${icon(Plus)}</button>`

const initialCollection = createTreeCollection<Node>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: 'ROOT',
    name: '',
    children: [
      {
        id: 'node_modules',
        name: 'node_modules',
        children: [
          { id: 'node_modules/zag-js', name: 'zag-js' },
          { id: 'node_modules/pandacss', name: 'panda' },
          {
            id: 'node_modules/@types',
            name: '@types',
            children: [
              { id: 'node_modules/@types/react', name: 'react' },
              { id: 'node_modules/@types/react-dom', name: 'react-dom' },
            ],
          },
        ],
      },
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'src/app.tsx', name: 'app.tsx' },
          { id: 'src/index.ts', name: 'index.ts' },
        ],
      },
      { id: 'panda.config', name: 'panda.config.ts' },
      { id: 'package.json', name: 'package.json' },
      { id: 'renovate.json', name: 'renovate.json' },
      { id: 'readme.md', name: 'README.md' },
    ],
  },
})

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-tree-view class="${styles.Root}">
      <ark-tree-view-tree class="${styles.Tree}">
        <template data-branch>
          <ark-tree-view-node-group class="${styles.NodeGroup}">
            <ark-tree-view-node class="${styles.Node}">
              <ark-tree-view-cell class="${styles.Cell}">
                <ark-tree-view-node-expand-trigger class="${styles.NodeExpandTrigger}">
                  <ark-tree-view-node-indicator class="${styles.NodeIndicator}">${icon(ChevronRight)}</ark-tree-view-node-indicator>
                </ark-tree-view-node-expand-trigger>
                <ark-tree-view-node-text class="${styles.NodeText}"></ark-tree-view-node-text>
                <div class="${styles.ActionGroup}">${removeAction}${addAction}</div>
              </ark-tree-view-cell>
            </ark-tree-view-node>
            <ark-tree-view-node-group-content class="${styles.NodeGroupContent}">
              <ark-tree-view-indent-guide class="${styles.IndentGuide}"></ark-tree-view-indent-guide>
            </ark-tree-view-node-group-content>
          </ark-tree-view-node-group>
        </template>
        <template>
          <ark-tree-view-node class="${styles.Node}">
            <ark-tree-view-cell class="${styles.Cell}">
              <ark-tree-view-node-text class="${styles.NodeText}"></ark-tree-view-node-text>
              <div class="${styles.ActionGroup}">${removeAction}</div>
            </ark-tree-view-cell>
          </ark-tree-view-node>
        </template>
      </ark-tree-view-tree>
    </ark-tree-view>`

  const tree = root.querySelector('ark-tree-view')!
  let collection = initialCollection
  tree.collection = collection

  tree.addEventListener(
    'click',
    (event) => {
      const button = (event.target as Element).closest<HTMLElement>('[data-action]')
      const value = button?.closest('[value]')?.getAttribute('value')
      if (!button || value == null) return
      event.stopPropagation()
      const indexPath = collection.getIndexPath(value)
      const node = collection.findNode(value)
      if (!indexPath || !node) return
      if (button.dataset.action === 'remove') {
        collection = collection.remove([indexPath])
      } else {
        if (!collection.isBranchNode(node)) return
        const children = [{ id: `untitled-${Date.now()}`, name: 'untitled.tsx' }, ...(node.children || [])]
        collection = collection.replace(indexPath, { ...node, children })
        tree.expand([value])
      }
      tree.collection = collection
    },
    { capture: true },
  )
}
