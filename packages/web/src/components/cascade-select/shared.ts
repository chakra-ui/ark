import type { IndexPath, TreeCollection } from '@zag-js/collection'
import * as cascadeSelect from '@zag-js/cascade-select'

import { cloneTemplate, defineCollection, type Item } from '../../utils/collection.js'
import { rootOf } from '../../utils/define.js'

export const root = 'ark-cascade-select'

export const listTag = 'ark-cascade-select-list'

export const itemTag = 'ark-cascade-select-item'

export const itemTextTag = 'ark-cascade-select-item-text'

type Tree = TreeCollection<any>

export const collection = defineCollection<Tree>({
  item: itemTag,
  itemText: itemTextTag,
  list: 'ark-cascade-select-content',
  create: (items: Item[]) =>
    cascadeSelect.collection<Item>({
      rootNode: { value: '', label: '', disabled: false, children: items },
      nodeToChildren: (node) => node.children ?? [],
    }),
  readMarkup: () => [],
  render: () => {},
})

export const json = (el: Element, name: string) => {
  const value = el.getAttribute(name)
  if (value == null) return undefined
  if (value.trim() === '') return []
  try {
    const parsed: unknown = JSON.parse(value)
    return Array.isArray(parsed) ? (parsed as string[][]) : undefined
  } catch {
    return undefined
  }
}

const parseIndexPath = (value: string | null): IndexPath | null =>
  value == null ? null : value === '' ? [] : value.split('.').map(Number)

export function itemPropsOf(part: HTMLElement, tag: string) {
  const holder = part.closest(tag)
  const indexPath = parseIndexPath(holder?.getAttribute('index-path') ?? null)
  const rootEl = rootOf<HTMLElement>(part, root)
  const coll = rootEl ? collection.get(rootEl) : undefined
  if (!indexPath || !coll) return null
  const item = indexPath.length ? coll.at(indexPath) : coll.rootNode
  if (!item) return null
  return { item, indexPath, value: coll.getValuePath(indexPath) }
}

interface Level {
  node: unknown
  indexPath: IndexPath
}

function levelsOf(coll: Tree, highlightedValue: string[]): Level[] {
  const levels: Level[] = [{ node: coll.rootNode, indexPath: [] }]
  let node: unknown = coll.rootNode
  let indexPath: IndexPath = []
  for (const value of highlightedValue) {
    const children = coll.getNodeChildren(node)
    const index = children.findIndex((child) => coll.getNodeValue(child) === value)
    if (index < 0) break
    node = children[index]
    indexPath = [...indexPath, index]
    if (!coll.isBranchNode(node)) break
    levels.push({ node, indexPath })
  }
  return levels
}

const keyOf = (indexPath: IndexPath) => indexPath.join('.')

function createPart(doc: Document, tag: string, child?: string) {
  const node = doc.createElement(tag)
  if (child) node.append(doc.createElement(child))
  return node
}

function renderItems(list: HTMLElement, coll: Tree, level: Level, templates: HTMLElement) {
  const doc = list.ownerDocument
  const reusable = new Map<string, HTMLElement>()
  for (const node of list.querySelectorAll<HTMLElement>(`:scope > ${itemTag}[data-rendered]`)) {
    reusable.set(node.getAttribute('index-path') ?? '', node)
  }

  const nodes = coll.getNodeChildren(level.node).map((child, index) => {
    const indexPath = [...level.indexPath, index]
    const key = keyOf(indexPath)
    const branch = coll.isBranchNode(child)
    const reused = reusable.get(key)
    const keep = reused && reused.hasAttribute('data-branch') === branch
    if (keep) reusable.delete(key)
    const node = keep
      ? reused
      : cloneTemplate(
          templates.querySelector<HTMLTemplateElement>(
            `:scope > template${branch ? '[data-branch]' : ':not([data-branch])'}`,
          ),
          () => createPart(doc, itemTag, itemTextTag),
        )
    node.setAttribute('index-path', key)
    node.setAttribute('value', coll.getNodeValue(child))
    node.toggleAttribute('data-branch', branch)
    const text = node.querySelector(itemTextTag)
    const label = coll.stringifyNode(child) ?? ''
    if (text && text.textContent !== label) text.textContent = label
    return node
  })

  for (const node of reusable.values()) node.remove()
  let anchor: Element | null = null
  for (const child of list.children) if (child.localName === 'template') anchor = child
  for (const node of nodes) {
    const next = anchor ? anchor.nextElementSibling : list.firstElementChild
    if (next !== node) {
      if (anchor) anchor.after(node)
      else list.prepend(node)
    }
    anchor = node
  }
}

export function renderPanels(content: HTMLElement, coll: Tree, highlightedValue: string[]) {
  const doc = content.ownerDocument
  const levels = levelsOf(coll, highlightedValue)
  const rendered = Array.from(content.querySelectorAll<HTMLElement>(`:scope > ${listTag}[data-rendered]`))
  let authored = content.querySelector<HTMLElement>(`:scope > ${listTag}:not([data-rendered])`)
  if (!authored) {
    if (content.querySelector(':scope > template')) {
      for (const list of rendered) list.remove()
      return
    }
    authored = content.appendChild(doc.createElement(listTag))
  }
  const lists = [authored, ...rendered]

  levels.forEach((level, depth) => {
    let list = lists[depth]
    if (!list) {
      list = authored.cloneNode(false) as HTMLElement
      list.setAttribute('data-rendered', '')
      list.setAttribute('index-path', keyOf(level.indexPath))
      content.appendChild(list)
    }
    list.setAttribute('index-path', keyOf(level.indexPath))
    renderItems(list, coll, level, authored)
  })

  for (const list of lists.slice(levels.length)) list.remove()
}

export const hiddenInputs = new WeakMap<HTMLElement, HTMLInputElement>()
