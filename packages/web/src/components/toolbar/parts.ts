import type * as toolbar from '@zag-js/toolbar'
import { definePart, wrapped } from '../../utils/define.js'
import { root } from './shared.js'

const itemProps = (el: HTMLElement) => ({
  value: el.getAttribute('value') ?? '',
  disabled: el.hasAttribute('disabled'),
  focusableWhenDisabled: el.getAttribute('focusable-when-disabled') !== 'false',
})

const itemTarget = (el: HTMLElement) =>
  el.querySelector<HTMLElement>(':scope > :is(button, a), :scope > * > :is(button, a)')

const inputTarget = (el: HTMLElement) => el.querySelector<HTMLElement>(':scope > input, :scope > * > input')

export const ToolbarGroup = definePart<toolbar.Api>({
  tag: 'ark-toolbar-group',
  root,
  attributes: ['value', 'disabled'],
  props: (api, el) =>
    api.getGroupProps({ value: el.getAttribute('value') ?? '', disabled: el.hasAttribute('disabled') }),
})

export const ToolbarSeparator = definePart<toolbar.Api>({
  tag: 'ark-toolbar-separator',
  root,
  props: (api) => api.getSeparatorProps(),
})

export const ToolbarItem = definePart<toolbar.Api, toolbar.ItemState>({
  tag: 'ark-toolbar-item',
  root,
  attributes: ['value', 'disabled', 'focusable-when-disabled'],
  target: itemTarget,
  props: (api, el) => api.getItemProps(itemProps(el)),
  state: (api, el) => api.getItemState(itemProps(el)),
})

export const ToolbarLink = definePart<toolbar.Api>({
  tag: 'ark-toolbar-link',
  root,
  attributes: ['value'],
  target: wrapped('a'),
  props: (api, el) => api.getLinkProps({ value: el.getAttribute('value') ?? '' }),
})

export const ToolbarInput = definePart<toolbar.Api, toolbar.ItemState>({
  tag: 'ark-toolbar-input',
  root,
  attributes: ['value', 'disabled', 'focusable-when-disabled'],
  target: inputTarget,
  props: (api, el) => api.getInputProps(itemProps(el)),
  state: (api, el) => api.getItemState(itemProps(el)),
})
