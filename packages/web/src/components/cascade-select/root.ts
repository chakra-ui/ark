import * as cascadeSelect from '@zag-js/cascade-select'
import { spreadProps } from '@zag-js/vanilla'

import { positioning, positioningAttributes, str } from '../../utils/attrs.js'
import { describedBy, withField } from '../../utils/field.js'
import { definePresenceRoot } from '../../utils/presence.js'
import { collection, hiddenInputs, json, root } from './shared.js'

type HighlightTrigger = NonNullable<cascadeSelect.Props['highlightTrigger']>

definePresenceRoot<cascadeSelect.Api>({
  tag: root,
  machine: cascadeSelect.machine,
  connect: cascadeSelect.connect,
  present: (api) => api.open,

  attributes: [
    'value',
    'default-value',
    'multiple',
    'disabled',
    'invalid',
    'read-only',
    'required',
    'name',
    'form',
    'allow-parent-selection',
    'close-on-select',
    'highlight-trigger',
    'loop-focus',
    'dismissable',
    ...positioningAttributes,
  ],
  properties: ['scrollToIndexFn', 'formatValue', 'initialFocusEl', 'finalFocusEl', 'dismissable', 'ids', 'positioning'],
  ownProperties: ['collection'],
  propertyChanged: (el, name) => {
    if (name === 'collection') collection.update(el)
  },

  state: {
    open: {
      get: (api) => api.open,
      set: (api, open) => api.setOpen(!!open),
    },
    value: {
      get: (api) => api.value,
      set: (api, value) => api.setValue(value),
    },
  },

  actions: {
    clearValue: (api, value?: string[]) => api.clearValue(value),
  },

  props: (el) =>
    withField(el, 'hiddenInput', {
      collection: collection.get(el),
      value: json(el, 'value'),
      defaultValue: json(el, 'default-value'),
      multiple: el.hasAttribute('multiple'),
      disabled: el.hasAttribute('disabled'),
      invalid: el.hasAttribute('invalid'),
      readOnly: el.hasAttribute('read-only'),
      required: el.hasAttribute('required'),
      name: str(el, 'name'),
      form: str(el, 'form'),
      allowParentSelection: el.hasAttribute('allow-parent-selection'),
      closeOnSelect: el.getAttribute('close-on-select') === 'false' ? false : undefined,
      highlightTrigger: str<HighlightTrigger>(el, 'highlight-trigger'),
      loopFocus: el.hasAttribute('loop-focus') && el.getAttribute('loop-focus') !== 'false',
      dismissable: el.getAttribute('dismissable') === 'false' ? false : undefined,
      positioning: positioning(el),
    }),

  events: {
    onHighlightChange: 'highlightchange',
    onValueChange: 'valuechange',
    onOpenChange: 'openchange',
  },

  rootProps: (api) => api.getRootProps(),
  setup: (el) => {
    const cleanup = collection.setup(el)
    const input = el.ownerDocument.createElement('input')
    el.append(input)
    hiddenInputs.set(el, input)
    return () => {
      cleanup()
      input.remove()
      hiddenInputs.delete(el)
    }
  },
  render: (api, el) => {
    const input = hiddenInputs.get(el)
    if (input) spreadProps(input, { ...describedBy(el), ...api.getHiddenInputProps() }, el.machineId)
  },
})
