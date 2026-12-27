import type * as toggleGroup from '@zag-js/toggle-group'
import { definePart, wrappedButton } from '../../utils/define.js'
import { withToolbarItem } from '../../utils/toolbar.js'
import { root } from './shared.js'

const itemProps = (el: HTMLElement) => ({
  value: el.getAttribute('value') ?? '',
  disabled: el.hasAttribute('disabled'),
})

export const ToggleGroupItem = definePart<toggleGroup.Api, toggleGroup.ItemState>({
  tag: 'ark-toggle-group-item',
  root,
  attributes: ['value', 'disabled'],
  target: wrappedButton,
  props: (api, el) => {
    const item = itemProps(el)
    if (el.closest('ark-toggle-group')?.getAttribute('roving-focus') === 'false') return api.getItemProps(item)
    return withToolbarItem(el, api.getItemProps(item), { value: item.value, disabled: api.getItemState(item).disabled })
  },
  state: (api, el) => api.getItemState(itemProps(el)),
})
