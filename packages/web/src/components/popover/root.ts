import * as popover from '@zag-js/popover'
import { controlled, positioningAttributes, triggerValueAttributes, triggerValueProps } from '../../utils/attrs.js'
import { definePresenceRoot } from '../../utils/presence.js'
import { focusEl, positioningOf, root } from './shared.js'

definePresenceRoot<popover.Api>({
  properties: [
    'initialFocusEl',
    'finalFocusEl',
    'ids',
    'translations',
    'positioning',
    'dismissable',
    'parentId',
    'persistentElements',
  ],

  tag: root,
  machine: popover.machine,
  connect: popover.connect,
  present: (api) => api.open,
  attributes: [
    'open',
    ...triggerValueAttributes,
    'default-open',
    'modal',
    'dismissable',
    'initial-focus',
    'final-focus',
    'offset',
    'flip',
    ...positioningAttributes,
  ],
  state: {
    open: {
      get: (api) => api.open,
      set: (api, open) => api.setOpen(!!open),
    },
  },
  props: (el) => ({
    open: controlled(el, 'open'),
    ...triggerValueProps(el),
    defaultOpen: el.hasAttribute('default-open'),
    modal: el.getAttribute('modal') === 'trap-focus' ? 'trap-focus' : el.hasAttribute('modal'),
    dismissable: el.getAttribute('dismissable') === 'false' ? false : undefined,
    initialFocusEl: focusEl(el, 'initial-focus'),
    finalFocusEl: focusEl(el, 'final-focus'),
    positioning: positioningOf(el),
  }),
  events: {
    onOpenChange: 'openchange',
    onTriggerValueChange: 'triggervaluechange',
  },
})
