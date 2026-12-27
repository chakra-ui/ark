import * as segmentGroup from '@zag-js/segmented-control'

import { str } from '../../utils/attrs.js'
import { defineRoot } from '../../utils/define.js'
import { toolbarOf } from '../../utils/toolbar.js'
import { root } from './shared.js'

type Orientation = NonNullable<segmentGroup.Props['orientation']>

const controlledValue = (el: Element) => {
  if (!el.hasAttribute('value')) return undefined
  return el.getAttribute('value') || null
}

defineRoot<segmentGroup.Api>({
  tag: root,
  machine: segmentGroup.machine,
  connect: segmentGroup.connect,

  attributes: [
    'value',
    'default-value',
    'name',
    'form',
    'disabled',
    'invalid',
    'required',
    'readonly',
    'orientation',
    'loop-focus',
    'preview-on-hover',
  ],
  properties: ['ids'],
  state: {
    value: {
      get: (api) => api.value,
      set: (api, value) => (value == null ? api.clearValue() : api.setValue(value)),
    },
  },
  props: (el) => ({
    value: controlledValue(el),
    defaultValue: str(el, 'default-value'),
    name: str(el, 'name'),
    form: str(el, 'form'),
    disabled: el.hasAttribute('disabled'),
    toolbar: toolbarOf(el),
    invalid: el.hasAttribute('invalid'),
    required: el.hasAttribute('required'),
    readOnly: el.hasAttribute('readonly'),
    orientation: str<Orientation>(el, 'orientation'),
    loopFocus: el.getAttribute('loop-focus') !== 'false',
    previewOnHover: el.hasAttribute('preview-on-hover'),
  }),

  events: {
    onValueChange: 'valuechange',
  },

  rootProps: (api) => api.getRootProps(),
})
