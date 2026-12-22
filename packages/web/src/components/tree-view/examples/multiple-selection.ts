import { createElement, ChevronRight, File, Folder } from 'lucide'

import '@ark-ui/web/tree-view'

import button from 'styles/button.module.css'
import styles from 'styles/tree-view.module.css'

interface Asset {
  value: string
  label: string
  size?: number
  children?: Asset[]
}

const assets: Asset[] = [
  {
    value: 'brand',
    label: 'brand',
    children: [
      { value: 'brand/logo.svg', label: 'logo.svg', size: 12_400 },
      { value: 'brand/logo-dark.svg', label: 'logo-dark.svg', size: 12_600 },
      { value: 'brand/wordmark.png', label: 'wordmark.png', size: 84_000 },
    ],
  },
  {
    value: 'icons',
    label: 'icons',
    children: [
      { value: 'icons/arrow.svg', label: 'arrow.svg', size: 1_800 },
      { value: 'icons/check.svg', label: 'check.svg', size: 1_200 },
      { value: 'icons/close.svg', label: 'close.svg', size: 1_300 },
    ],
  },
  {
    value: 'illustrations',
    label: 'illustrations',
    children: [
      { value: 'illustrations/onboarding.png', label: 'onboarding.png', size: 1_240_000 },
      { value: 'illustrations/empty-state.png', label: 'empty-state.png', size: 640_000 },
    ],
  },
  { value: 'press-kit.zip', label: 'press-kit.zip', size: 18_400_000 },
]

const sizes = new Map<string, number>()
const collectSizes = (nodes: Asset[]) => {
  for (const node of nodes) {
    if (node.children) collectSizes(node.children)
    else sizes.set(node.value, node.size ?? 0)
  }
}
collectSizes(assets)

const formatSize = (bytes: number) =>
  bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`

const icon = (node: typeof File) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const branch = ({ value, label }: Asset, children: string[]) => /* html */ `
  <ark-tree-view-node-group class="${styles.NodeGroup}" value="${value}">
    <ark-tree-view-node class="${styles.Node}">
      <ark-tree-view-cell class="${styles.Cell}">
        <ark-tree-view-node-expand-trigger class="${styles.NodeExpandTrigger}">
          <ark-tree-view-node-indicator class="${styles.NodeIndicator}">${icon(ChevronRight)}</ark-tree-view-node-indicator>
        </ark-tree-view-node-expand-trigger>
        <ark-tree-view-node-text class="${styles.NodeText}">${icon(Folder)}${label}</ark-tree-view-node-text>
      </ark-tree-view-cell>
    </ark-tree-view-node>
    <ark-tree-view-node-group-content class="${styles.NodeGroupContent}">
      <ark-tree-view-indent-guide class="${styles.IndentGuide}"></ark-tree-view-indent-guide>
      ${children.join('')}
    </ark-tree-view-node-group-content>
  </ark-tree-view-node-group>`

const leaf = ({ value, label, size = 0 }: Asset) => /* html */ `
  <ark-tree-view-node class="${styles.Node}" value="${value}">
    <ark-tree-view-cell class="${styles.Cell}">
      <ark-tree-view-node-text class="${styles.NodeText}">${icon(File)}${label}</ark-tree-view-node-text>
      <span class="${styles.NodeMeta}">${formatSize(size)}</span>
    </ark-tree-view-cell>
  </ark-tree-view-node>`

const renderTree = (nodes: Asset[]): string[] =>
  nodes.map((node) => (node.children ? branch(node, renderTree(node.children)) : leaf(node)))

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-tree-view class="${styles.Root}" selection-mode="multiple" selected-value="" default-expanded-value="brand,icons">
      <ark-tree-view-label class="${styles.Label}">Brand assets</ark-tree-view-label>
      <ark-tree-view-tree class="${styles.Tree}">${renderTree(assets).join('')}</ark-tree-view-tree>
      <div class="${styles.SelectionBar}" data-empty>
        <span>Shift or ⌘-click to pick files</span>
        <button class="${button.Root}" disabled>Clear</button>
      </div>
    </ark-tree-view>`

  const tree = root.querySelector('ark-tree-view')!
  const bar = root.querySelector<HTMLElement>(`.${styles.SelectionBar}`)!
  const clear = bar.querySelector('button')!

  const render = (selected: string[]) => {
    tree.setAttribute('selected-value', selected.join(','))
    const files = selected.filter((value) => sizes.has(value))
    const total = files.reduce((sum, value) => sum + (sizes.get(value) ?? 0), 0)
    bar.toggleAttribute('data-empty', files.length === 0)
    clear.disabled = files.length === 0
    bar.querySelector('span')!.textContent =
      files.length === 0
        ? 'Shift or ⌘-click to pick files'
        : `${files.length} ${files.length === 1 ? 'file' : 'files'} · ${formatSize(total)}`
  }

  tree.addEventListener('selectionchange', (event) => render(event.detail.selectedValue))
  clear.addEventListener('click', () => render([]))
}
