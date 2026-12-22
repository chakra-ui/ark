import type * as combobox from '@zag-js/combobox'

import { positionOf } from '../../utils/collection.js'
import { definePart, rootOf, wrapped, wrappedButton } from '../../utils/define.js'
import { definePresencePart } from '../../utils/presence.js'
import { collection, hasGroup, isFilteredOut, itemOf, root } from './shared.js'
import { describedBy } from '../../utils/field.js'

const itemStateOf = (api: combobox.Api, el: HTMLElement) => {
  const item = itemOf(el)
  return item ? api.getItemState({ item }) : undefined
}

export const ComboboxLabel = definePart<combobox.Api>({
  tag: 'ark-combobox-label',
  root,
  props: (api) => api.getLabelProps(),
})

export const ComboboxControl = definePart<combobox.Api>({
  tag: 'ark-combobox-control',
  root,
  props: (api) => api.getControlProps(),
})

export const ComboboxInput = definePart<combobox.Api>({
  tag: 'ark-combobox-input',
  root,
  target: wrapped('input'),
  props: (api, el) => ({ ...describedBy(el), ...api.getInputProps() }),
})

const firstInput = (el: HTMLElement) =>
  el.querySelector<HTMLInputElement>(':scope > input:not([data-value])') ??
  el.insertBefore(el.ownerDocument.createElement('input'), el.firstChild)

function syncValueInputs(api: combobox.Api, el: HTMLElement) {
  const values = api.multiple ? api.value : []
  const { name, form, disabled } = api.getHiddenInputProps({ value: '' }) as {
    name?: string
    form?: string
    disabled?: boolean
  }

  const inputs = Array.from(el.querySelectorAll<HTMLInputElement>(':scope > input[data-value]'))
  for (const input of inputs.slice(values.length)) input.remove()

  values.forEach((value, index) => {
    const input = inputs[index] ?? el.appendChild(el.ownerDocument.createElement('input'))
    input.type = 'hidden'
    input.setAttribute('data-value', '')
    input.value = value
    input.disabled = !!disabled
    if (name) input.setAttribute('name', name)
    else input.removeAttribute('name')
    if (form) input.setAttribute('form', form)
    else input.removeAttribute('form')
  })
}

export const ComboboxHiddenInput = definePart<combobox.Api>({
  tag: 'ark-combobox-hidden-input',
  root,
  target: firstInput,
  props: (api, el) => ({ ...describedBy(el), ...api.getHiddenInputProps() }),
  render: (api, el) => syncValueInputs(api, el),
})

export const ComboboxTrigger = definePart<combobox.Api, combobox.TriggerState>({
  tag: 'ark-combobox-trigger',
  root,
  target: wrappedButton,
  attributes: ['focusable'],
  props: (api, el) => api.getTriggerProps({ focusable: el.hasAttribute('focusable') }),
  state: (api, el) => api.getTriggerState({ focusable: el.hasAttribute('focusable') }),
})

export const ComboboxClearTrigger = definePart<combobox.Api>({
  tag: 'ark-combobox-clear-trigger',
  root,
  target: wrappedButton,
  props: (api) => api.getClearTriggerProps(),
})

export const ComboboxPositioner = definePresencePart<combobox.Api>({
  tag: 'ark-combobox-positioner',
  root,
  animates: false,
  props: (api) => api.getPositionerProps(),
})

export const ComboboxContent = definePresencePart<combobox.Api, combobox.ContentState>({
  tag: 'ark-combobox-content',
  root,
  props: (api) => api.getContentProps(),
  state: (api) => api.getContentState(),
})

export const ComboboxList = definePart<combobox.Api>({
  tag: 'ark-combobox-list',
  root,
  attributes: ['manual'],
  props: (api) => api.getListProps(),
})

export const ComboboxSelectAll = definePart<combobox.Api, combobox.SelectAllState>({
  tag: 'ark-combobox-select-all',
  root,
  props: (api) => api.getSelectAllProps(),
  state: (api) => api.getSelectAllState(),
})

export const ComboboxEmpty = definePart<combobox.Api>({
  tag: 'ark-combobox-empty',
  root,
  props: (api) => ({
    ...api.getEmptyProps(),
    hidden: api.collection.size > 0,
  }),
})

export const ComboboxItemGroup = definePart<combobox.Api>({
  tag: 'ark-combobox-item-group',
  root,
  attributes: ['name'],
  props: (api, el) => {
    const id = el.getAttribute('name') ?? ''
    return {
      ...api.getItemGroupProps({ id }),
      hidden: !hasGroup(api.collection, id),
    }
  },
})

export const ComboboxItemGroupLabel = definePart<combobox.Api>({
  tag: 'ark-combobox-item-group-label',
  root,
  props: (api, el) =>
    api.getItemGroupLabelProps({ htmlFor: el.closest('ark-combobox-item-group')?.getAttribute('name') ?? '' }),
})

export const ComboboxItem = definePart<combobox.Api, combobox.ItemState | undefined>({
  tag: 'ark-combobox-item',
  root,
  attributes: ['value', 'disabled'],
  // A wrapped link becomes the item
  target: wrapped('a'),
  display: 'block',
  props: (api, el) => {
    const item = itemOf(el)
    if (!item) return {}
    const value = api.collection.getItemValue(item) ?? ''
    return {
      ...api.getItemProps({ item }),
      ...positionOf(api.collection, value),
      hidden: isFilteredOut(el, value),
    }
  },
  state: (api, el) => itemStateOf(api, el),
})

export const ComboboxItemText = definePart<combobox.Api, combobox.ItemState | undefined>({
  tag: 'ark-combobox-item-text',
  root,
  props: (api, el) => {
    const item = itemOf(el)
    return item ? api.getItemTextProps({ item }) : {}
  },
  state: (api, el) => itemStateOf(api, el),
})

export const ComboboxItemIndicator = definePart<combobox.Api, combobox.ItemState | undefined>({
  tag: 'ark-combobox-item-indicator',
  root,
  props: (api, el) => {
    const item = itemOf(el)
    return item ? api.getItemIndicatorProps({ item }) : {}
  },
  state: (api, el) => itemStateOf(api, el),
})

const chipItemOf = (api: combobox.Api, el: HTMLElement): combobox.CollectionItem | undefined => {
  const value = el.closest<HTMLElement>('ark-combobox-chip')?.getAttribute('value')
  if (value == null) return undefined
  const selected = api.selectedItems.find((item) => api.collection.getItemValue(item) === value)
  if (selected) return selected
  const rootEl = rootOf<HTMLElement>(el, root)
  return (rootEl && collection.get(rootEl)?.find(value)) ?? undefined
}

export const ComboboxChipGroup = definePart<combobox.Api>({
  tag: 'ark-combobox-chip-group',
  root,
  props: (api) => api.getChipGroupProps(),
})

export const ComboboxChip = definePart<combobox.Api, combobox.ChipState | undefined>({
  tag: 'ark-combobox-chip',
  root,
  attributes: ['value'],
  props: (api, el) => {
    const item = chipItemOf(api, el)
    return item ? api.getChipProps({ item }) : {}
  },
  state: (api, el) => {
    const item = chipItemOf(api, el)
    return item ? api.getChipState({ item }) : undefined
  },
})

export const ComboboxChipRemoveTrigger = definePart<combobox.Api>({
  tag: 'ark-combobox-chip-remove-trigger',
  root,
  target: wrappedButton,
  props: (api, el) => {
    const item = chipItemOf(api, el)
    return item ? api.getChipRemoveTriggerProps({ item }) : {}
  },
})
