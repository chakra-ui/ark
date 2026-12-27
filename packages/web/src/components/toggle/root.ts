import * as toggle from '@zag-js/toggle'

import { controlled } from '../../utils/attrs.js'
import { defineRoot, wrapped } from '../../utils/define.js'
import { root } from './shared.js'

const pressedOf = (el: Element, name: string) => (el.getAttribute(name) === 'mixed' ? 'mixed' : controlled(el, name))

defineRoot<toggle.Api>({
  tag: root,
  machine: toggle.machine,
  connect: toggle.connect,

  attributes: ['pressed', 'default-pressed', 'disabled'],
  state: {
    pressed: {
      get: (api) => api.pressed,
      set: (api, value) => api.setPressed(!!value),
    },
  },
  props: (el) => ({
    pressed: pressedOf(el, 'pressed'),
    defaultPressed: pressedOf(el, 'default-pressed'),
    disabled: el.hasAttribute('disabled'),
  }),

  events: {
    onPressedChange: 'pressedchange',
  },

  target: wrapped('button'),
  rootProps: (api) => api.getRootProps(),
})
