import * as toolbar from '@zag-js/toolbar'
import { str } from '../../utils/attrs.js'
import { defineRoot } from '../../utils/define.js'
import { refreshGroups } from '../../utils/toolbar.js'
import { root } from './shared.js'

defineRoot<toolbar.Api>({
  properties: ['ids'],

  tag: root,
  machine: toolbar.machine,
  connect: toolbar.connect,
  attributes: ['disabled', 'orientation', 'loop-focus'],
  props: (el) => ({
    disabled: el.hasAttribute('disabled'),
    orientation: str<toolbar.Props['orientation'] & string>(el, 'orientation'),
    loopFocus: el.getAttribute('loop-focus') !== 'false',
  }),
  rootProps: (api) => api.getRootProps(),
  render: refreshGroups,
})
