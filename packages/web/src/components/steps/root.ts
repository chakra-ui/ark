import { createSharedMutationObserver } from '@zag-js/dom-query/observe'
import * as steps from '@zag-js/steps'
import { str } from '../../utils/attrs.js'
import { defineRoot } from '../../utils/define.js'
import { itemAttributes, readItems, root } from './shared.js'

const itemsObserver = createSharedMutationObserver({ subtree: true, childList: true, attributeFilter: itemAttributes })

type Orientation = NonNullable<steps.Props['orientation']>

const controlledValue = (el: Element) => (el.hasAttribute('value') ? str(el, 'value') : undefined)

const itemsKey = (el: HTMLElement) => JSON.stringify(readItems(el))

const observeItems = (el: HTMLElement & { refresh(): void }) => {
  let key = itemsKey(el)

  return itemsObserver.observe(el, () => {
    const next = itemsKey(el)
    if (next === key) return
    key = next
    el.refresh()
  })
}

defineRoot<steps.Api>({
  tag: root,
  machine: steps.machine,
  connect: steps.connect,

  attributes: ['value', 'default-value', 'orientation', 'linear'],
  properties: ['items', 'ids', 'translations'],
  state: {
    value: {
      get: (api) => api.value,
      set: (api, value) => api.setValue(value),
    },
  },
  props: (el) => ({
    items: readItems(el),
    value: controlledValue(el),
    defaultValue: str(el, 'default-value'),
    orientation: str<Orientation>(el, 'orientation') ?? 'horizontal',
    linear: el.hasAttribute('linear'),
  }),

  events: {
    onValueChange: 'valuechange',
    onNavigationBlocked: 'navigationblocked',
    onComplete: 'complete',
  },

  setup: observeItems,
  rootProps: (api) => api.getRootProps(),
})
