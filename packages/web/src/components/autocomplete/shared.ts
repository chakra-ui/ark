import type { ListCollection } from '@zag-js/collection'
import * as autocomplete from '@zag-js/autocomplete'

import { num, str } from '../../utils/attrs.js'
import { defineCollection, grouping, type Item } from '../../utils/collection.js'
import { rootOf } from '../../utils/define.js'
import { filterOf } from '../../utils/locale.js'

export const root = 'ark-autocomplete'

export const collection = defineCollection<ListCollection>({
  item: 'ark-autocomplete-item',
  itemText: 'ark-autocomplete-item-text',
  list: 'ark-autocomplete-list',
  itemGroup: 'ark-autocomplete-item-group',
  itemGroupLabel: 'ark-autocomplete-item-group-label',
  create: (items: Item[]) => autocomplete.collection({ items, ...grouping(items) }),
})

type Filter = 'contains' | 'starts-with' | 'none'

export const queries = new WeakMap<HTMLElement, string>()

export const queryOf = (el: HTMLElement) =>
  el.getAttribute('value') ?? queries.get(el) ?? el.getAttribute('default-value') ?? ''

const filtered = new WeakMap<HTMLElement, { source: ListCollection; key: string; result: ListCollection }>()

const unfilteredModes = ['inline', 'none']

export function filteredOf(el: HTMLElement) {
  const source = collection.get(el)
  if (!source) return undefined
  const mode = str(el, 'mode')
  const filter = (unfilteredModes.includes(mode ?? '') ? 'none' : (str(el, 'filter') ?? 'contains')) as Filter
  const limit = num(el, 'limit')
  const query = queryOf(el).trim()
  if ((!query || filter === 'none') && limit == null) return source
  const key = `${filter}|${limit}|${query}`
  const cached = filtered.get(el)
  if (cached && cached.source === source && cached.key === key) return cached.result
  const { contains, startsWith } = filterOf(el)
  const match = filter === 'starts-with' ? startsWith : contains

  const items =
    !query || filter === 'none'
      ? source.items
      : source.items.filter((item) => match(source.stringifyItem(item) ?? '', query))
  const result = source.setItems(limit == null ? items : items.slice(0, limit))
  filtered.set(el, { source, key, result })
  return result
}

export const hasGroup = (items: ListCollection, name: string) => items.group().some(([key]) => key === name)

export const itemOf = (part: HTMLElement) => {
  const value = collection.valueOf(part)
  const rootEl = rootOf<HTMLElement>(part, root)
  return value != null && rootEl ? collection.get(rootEl)?.find(value) : null
}

export const isFilteredOut = (part: HTMLElement, value: string) => {
  const rootEl = rootOf<HTMLElement>(part, root)
  return !!rootEl && !filteredOf(rootEl)?.has(value)
}
