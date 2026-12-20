import type * as cascadeSelect from '@zag-js/cascade-select'

import { definePart, rootOf, wrappedButton } from '../../utils/define.js'
import { describedBy } from '../../utils/field.js'
import { definePresencePart } from '../../utils/presence.js'
import { collection, itemPropsOf, itemTag, listTag, renderPanels, root } from './shared.js'

const itemStateOf = (api: cascadeSelect.Api, el: HTMLElement) => {
  const props = itemPropsOf(el, itemTag)
  return props ? api.getItemState(props) : undefined
}

export const CascadeSelectLabel = definePart<cascadeSelect.Api>({
  tag: 'ark-cascade-select-label',
  root,
  props: (api) => api.getLabelProps(),
})

export const CascadeSelectControl = definePart<cascadeSelect.Api>({
  tag: 'ark-cascade-select-control',
  root,
  props: (api) => api.getControlProps(),
})

export const CascadeSelectTrigger = definePart<cascadeSelect.Api, cascadeSelect.TriggerState>({
  tag: 'ark-cascade-select-trigger',
  root,
  target: wrappedButton,
  props: (api, el) => ({ ...describedBy(el), ...api.getTriggerProps() }),
  state: (api) => api.getTriggerState(),
})

export const CascadeSelectValueText = definePart<cascadeSelect.Api>({
  tag: 'ark-cascade-select-value-text',
  root,
  attributes: ['placeholder'],
  props: (api) => api.getValueTextProps(),
  render: (api, el) => {
    const text = api.valueAsString || el.getAttribute('placeholder') || ''
    if (el.textContent !== text) el.textContent = text
  },
})

export const CascadeSelectIndicator = definePart<cascadeSelect.Api>({
  tag: 'ark-cascade-select-indicator',
  root,
  props: (api) => api.getIndicatorProps(),
})

export const CascadeSelectClearTrigger = definePart<cascadeSelect.Api>({
  tag: 'ark-cascade-select-clear-trigger',
  root,
  target: wrappedButton,
  props: (api) => api.getClearTriggerProps(),
})

export const CascadeSelectPositioner = definePresencePart<cascadeSelect.Api>({
  tag: 'ark-cascade-select-positioner',
  root,
  animates: false,
  props: (api) => api.getPositionerProps(),
})

export const CascadeSelectContent = definePresencePart<cascadeSelect.Api, cascadeSelect.ContentState>({
  tag: 'ark-cascade-select-content',
  root,
  props: (api) => api.getContentProps(),
  state: (api) => api.getContentState(),
  render: (api, el) => {
    const rootEl = rootOf<HTMLElement>(el, root)
    const coll = rootEl ? collection.get(rootEl) : undefined
    if (coll) renderPanels(el, coll, api.highlightedValue)
  },
})

export const CascadeSelectList = definePart<cascadeSelect.Api>({
  tag: listTag,
  root,
  props: (api, el) => {
    const props = itemPropsOf(el, listTag)
    return props ? api.getListProps(props) : {}
  },
})

export const CascadeSelectItem = definePart<cascadeSelect.Api, cascadeSelect.ItemState | undefined>({
  tag: itemTag,
  root,
  props: (api, el) => {
    const props = itemPropsOf(el, itemTag)
    return props ? api.getItemProps(props) : {}
  },
  state: (api, el) => itemStateOf(api, el),
})

export const CascadeSelectItemText = definePart<cascadeSelect.Api, cascadeSelect.ItemState | undefined>({
  tag: 'ark-cascade-select-item-text',
  root,
  props: (api, el) => {
    const props = itemPropsOf(el, itemTag)
    return props ? api.getItemTextProps(props) : {}
  },
  state: (api, el) => itemStateOf(api, el),
})

export const CascadeSelectItemIndicator = definePart<cascadeSelect.Api, cascadeSelect.ItemState | undefined>({
  tag: 'ark-cascade-select-item-indicator',
  root,
  props: (api, el) => {
    const props = itemPropsOf(el, itemTag)
    return props ? api.getItemIndicatorProps(props) : {}
  },
  state: (api, el) => itemStateOf(api, el),
})
