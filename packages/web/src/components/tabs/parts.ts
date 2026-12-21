import type * as tabs from '@zag-js/tabs'
import { definePart, wrappedButton } from '../../utils/define.js'
import { definePresencePart } from '../../utils/presence.js'
import { root } from './shared.js'

const itemValue = (el: HTMLElement) => el.getAttribute('value') ?? ''

export const TabsList = definePart<tabs.Api>({ tag: 'ark-tabs-list', root, props: (api) => api.getListProps() })

const triggerProps = (el: HTMLElement) => ({ value: itemValue(el), disabled: el.hasAttribute('disabled') })

export const TabsTrigger = definePart<tabs.Api, tabs.TriggerState>({
  tag: 'ark-tabs-trigger',
  root,
  attributes: ['value', 'disabled'],
  target: wrappedButton,
  props: (api, el) => api.getTriggerProps(triggerProps(el)),
  state: (api, el) => api.getTriggerState(triggerProps(el)),
})

export const TabsContent = definePresencePart<tabs.Api, tabs.ContentState>({
  tag: 'ark-tabs-content',
  root,
  attributes: ['value'],
  immediate: true,
  present: (api, el) => api.value === itemValue(el),
  props: (api, el) => api.getContentProps({ value: itemValue(el) }),
  state: (api, el) => api.getContentState({ value: itemValue(el) }),
})

export const TabsIndicator = definePart<tabs.Api, tabs.IndicatorState>({
  tag: 'ark-tabs-indicator',
  root,
  props: (api) => api.getIndicatorProps(),
  state: (api) => api.getIndicatorState(),
})
