import type * as autocomplete from '@zag-js/autocomplete'

import { positionOf } from '../../utils/collection.js'
import { definePart, wrapped, wrappedButton } from '../../utils/define.js'
import { definePresencePart } from '../../utils/presence.js'
import { hasGroup, isFilteredOut, itemOf, root } from './shared.js'
import { describedBy } from '../../utils/field.js'

const itemStateOf = (api: autocomplete.Api, el: HTMLElement) => {
  const item = itemOf(el)
  return item ? api.getItemState({ item }) : undefined
}

export const AutocompleteLabel = definePart<autocomplete.Api>({
  tag: 'ark-autocomplete-label',
  root,
  props: (api) => api.getLabelProps(),
})

export const AutocompleteControl = definePart<autocomplete.Api>({
  tag: 'ark-autocomplete-control',
  root,
  props: (api) => api.getControlProps(),
})

export const AutocompleteInput = definePart<autocomplete.Api>({
  tag: 'ark-autocomplete-input',
  root,
  target: wrapped('input'),
  props: (api, el) => ({ ...describedBy(el), ...api.getInputProps() }),
})

export const AutocompleteTrigger = definePart<autocomplete.Api>({
  tag: 'ark-autocomplete-trigger',
  root,
  target: wrappedButton,
  props: (api) => api.getTriggerProps(),
})

export const AutocompleteClearTrigger = definePart<autocomplete.Api>({
  tag: 'ark-autocomplete-clear-trigger',
  root,
  target: wrappedButton,
  props: (api) => api.getClearTriggerProps(),
})

export const AutocompletePositioner = definePresencePart<autocomplete.Api>({
  tag: 'ark-autocomplete-positioner',
  root,
  animates: false,
  props: (api) => api.getPositionerProps(),
})

export const AutocompleteContent = definePresencePart<autocomplete.Api, autocomplete.ContentState>({
  tag: 'ark-autocomplete-content',
  root,
  props: (api) => api.getContentProps(),
  state: (api) => api.getContentState(),
})

export const AutocompleteList = definePart<autocomplete.Api>({
  tag: 'ark-autocomplete-list',
  root,
  attributes: ['manual'],
  props: (api) => api.getListProps(),
})

export const AutocompleteEmpty = definePart<autocomplete.Api>({
  tag: 'ark-autocomplete-empty',
  root,
  props: (api) => api.getEmptyProps(),
})

export const AutocompleteStatus = definePart<autocomplete.Api>({
  tag: 'ark-autocomplete-status',
  root,
  props: () => ({
    'data-autocomplete-status': '',
    role: 'status',
    'aria-live': 'polite',
    'aria-atomic': 'true',
  }),
})

export const AutocompleteSeparator = definePart<autocomplete.Api>({
  tag: 'ark-autocomplete-separator',
  root,
  props: (api) => api.getSeparatorProps(),
})

export const AutocompleteItemGroup = definePart<autocomplete.Api>({
  tag: 'ark-autocomplete-item-group',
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

export const AutocompleteItemGroupLabel = definePart<autocomplete.Api>({
  tag: 'ark-autocomplete-item-group-label',
  root,
  props: (api, el) =>
    api.getItemGroupLabelProps({
      htmlFor: el.closest('ark-autocomplete-item-group')?.getAttribute('name') ?? '',
    }),
})

export const AutocompleteItem = definePart<autocomplete.Api, autocomplete.ItemState | undefined>({
  tag: 'ark-autocomplete-item',
  root,
  attributes: ['value', 'disabled'],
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

export const AutocompleteItemText = definePart<autocomplete.Api, autocomplete.ItemState | undefined>({
  tag: 'ark-autocomplete-item-text',
  root,
  props: (api, el) => {
    const item = itemOf(el)
    return item ? api.getItemTextProps({ item }) : {}
  },
  state: (api, el) => itemStateOf(api, el),
})
