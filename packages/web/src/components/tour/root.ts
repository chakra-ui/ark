import * as tour from '@zag-js/tour'

import { num } from '../../utils/attrs.js'
import { definePresenceRoot } from '../../utils/presence.js'
import { flag, root } from './shared.js'

definePresenceRoot<tour.Api>({
  tag: root,
  machine: tour.machine,
  connect: tour.connect,
  present: (api) => api.open,

  attributes: ['dismissable', 'keyboard-navigation', 'prevent-interaction', 'spotlight-radius'],
  properties: ['ids', 'translations', 'steps', 'spotlightOffset', 'scrollToTargetFn', 'dismissable'],
  state: {
    stepId: {
      get: (api) => api.step?.id ?? null,
      set: (api, value) => (value ? api.setStep(String(value)) : undefined),
    },
  },
  props: (el) => ({
    dismissable: flag(el, 'dismissable'),
    keyboardNavigation: flag(el, 'keyboard-navigation'),
    preventInteraction: flag(el, 'prevent-interaction'),
    spotlightRadius: num(el, 'spotlight-radius'),
  }),

  actions: {
    start: (api, id?: string) => api.start(id),
    next: (api) => api.next(),
    previous: (api) => api.previous(),
  },

  events: {
    onStepChange: 'stepchange',
    onStepsChange: 'stepschange',
    onStatusChange: 'statuschange',
  },
})
