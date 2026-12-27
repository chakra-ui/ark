import * as autocomplete from '@zag-js/autocomplete'

import { num, positioning, positioningAttributes, str } from '../../utils/attrs.js'
import type { RootElement } from '../../utils/define.js'
import { getLocale } from '../../utils/locale.js'
import { definePresenceRoot } from '../../utils/presence.js'
import { collection, filteredOf, queries, root } from './shared.js'
import { withField } from '../../utils/field.js'

function setQuery(el: RootElement<autocomplete.Api>, query: string) {
  if (query === (queries.get(el) ?? '')) return

  queries.set(el, query)
  el.refresh()
}

definePresenceRoot<autocomplete.Api>({
  tag: root,
  machine: autocomplete.machine,
  connect: autocomplete.connect,
  present: (api) => api.open,

  attributes: [
    'highlight-on-hover',
    'value',
    'default-value',
    'mode',
    'disabled',
    'readonly',
    'invalid',
    'required',
    'name',
    'form',
    'placeholder',
    'locale',
    'filter',
    'limit',
    'loading',
    'open-on-click',
    'open-on-key-press',
    'auto-highlight',
    'submit-on-select',
    'loop-focus',
    'dismissable',
    'page-size',
    ...positioningAttributes,
  ],
  properties: ['scrollToIndexFn', 'navigate', 'ids', 'translations', 'positioning', 'openOnChange', 'dismissable'],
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
      set: (api, value) => api.setValue(String(value ?? '')),
    },
  },

  actions: {
    clearValue: (api) => api.clearValue(),
    selectValue: (api, value: string) => api.selectValue(value),
  },

  props: (el) =>
    withField(el, 'input', {
      collection: filteredOf(el),
      value: str(el, 'value'),
      defaultValue: str(el, 'default-value'),
      mode: str<autocomplete.Mode>(el, 'mode'),
      disabled: el.hasAttribute('disabled'),
      highlightOnHover: el.getAttribute('highlight-on-hover') !== 'false',
      readOnly: el.hasAttribute('readonly'),
      invalid: el.hasAttribute('invalid'),
      required: el.hasAttribute('required'),
      loading: el.hasAttribute('loading'),
      name: str(el, 'name'),
      form: str(el, 'form'),
      placeholder: str(el, 'placeholder'),
      locale: str(el, 'locale') ?? getLocale(el).locale,
      openOnClick: el.hasAttribute('open-on-click'),
      openOnKeyPress: el.getAttribute('open-on-key-press') !== 'false',
      autoHighlight: el.hasAttribute('auto-highlight'),
      submitOnSelect: el.hasAttribute('submit-on-select'),
      loopFocus: el.getAttribute('loop-focus') !== 'false',
      dismissable: el.getAttribute('dismissable') === 'false' ? false : undefined,
      pageSize: num(el, 'page-size'),
      positioning: positioning(el),
      onValueChange: (details: autocomplete.ValueChangeDetails) => setQuery(el, details.value),
    }),

  events: {
    onValueChange: 'valuechange',
    onHighlightChange: 'highlightchange',
    onSelect: 'itemselect',
    onOpenChange: 'openchange',
  },

  rootProps: (api) => api.getRootProps(),
  setup: (el) => collection.setup(el),
})
