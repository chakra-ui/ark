import * as numberFlow from '@zag-js/number-flow'

import { num, str } from '../../utils/attrs.js'
import { defineRoot } from '../../utils/define.js'
import { root } from './shared.js'

const liveOf = (el: Element): numberFlow.AriaLive | undefined => {
  const value = el.getAttribute('live')
  if (value == null) return undefined
  return value === '' ? 'polite' : (value as numberFlow.AriaLive)
}

defineRoot<numberFlow.Api>({
  tag: root,
  machine: numberFlow.machine,
  connect: numberFlow.connect,

  attributes: ['value', 'locale', 'prefix', 'suffix', 'spin-mode', 'live'],
  properties: ['ids', 'formatOptions', 'spinTiming', 'transformTiming'],
  state: {
    value: {
      get: (api) => api.value,
      set: (_api, value, el) => el.setAttribute('value', String(value)),
    },
  },
  props: (el) => ({
    value: num(el, 'value'),
    locale: str(el, 'locale'),
    prefix: str(el, 'prefix'),
    suffix: str(el, 'suffix'),
    spinMode: str<numberFlow.SpinMode>(el, 'spin-mode'),
    'aria-live': liveOf(el),
  }),

  events: {
    onSpinStart: 'spinstart',
    onSpinEnd: 'spinend',
  },

  rootProps: (api) => api.getRootProps(),
})
