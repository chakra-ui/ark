import type * as segmentGroup from '@zag-js/segmented-control'

import { definePart, ownInput, wrapped } from '../../utils/define.js'
import { withToolbarItem } from '../../utils/toolbar.js'
import { itemTag, root } from './shared.js'

type ItemPropsFn = (api: segmentGroup.Api, item: segmentGroup.ItemProps, el: HTMLElement) => Record<string, any>
type Target = (el: HTMLElement) => HTMLElement | null

const itemOf = (part: HTMLElement): segmentGroup.ItemProps | null => {
  const item = part.closest(itemTag)
  const value = item?.getAttribute('value')
  if (!item || value == null) return null

  return {
    value,
    disabled: item.hasAttribute('disabled'),
    invalid: item.hasAttribute('invalid'),
  }
}

const defineItemPart = (tag: string, props: ItemPropsFn, target?: Target, attributes?: string[]) =>
  definePart<segmentGroup.Api, segmentGroup.ItemState | undefined>({
    tag,
    root,
    attributes,
    target,
    props: (api, el) => {
      const item = itemOf(el)
      return item ? props(api, item, el) : {}
    },
    state: (api, el) => {
      const item = itemOf(el)
      return item ? api.getItemState(item) : undefined
    },
  })

export const SegmentGroupLabel = definePart<segmentGroup.Api>({
  tag: 'ark-segment-group-label',
  root,
  props: (api) => api.getLabelProps(),
})

export const SegmentGroupIndicator = definePart<segmentGroup.Api>({
  tag: 'ark-segment-group-indicator',
  root,
  props: (api) => api.getIndicatorProps(),
})

export const SegmentGroupItem = defineItemPart(
  itemTag,
  (api, item, el) =>
    withToolbarItem(el, api.getItemProps(item), { value: item.value, disabled: api.getItemState(item).disabled }),
  wrapped('button'),
  ['value', 'disabled', 'invalid'],
)

export const SegmentGroupItemText = defineItemPart('ark-segment-group-item-text', (api, item) =>
  api.getItemTextProps(item),
)

export const SegmentGroupHiddenInput = definePart<segmentGroup.Api>({
  tag: 'ark-segment-group-hidden-input',
  root,
  target: ownInput,
  props: (api) => api.getHiddenInputProps(),
})
