import * as dateInput from '@zag-js/date-input'

import { num, str } from '../../utils/attrs.js'
import { parseDateValues } from '../../utils/date-value.js'
import { defineRoot } from '../../utils/define.js'
import { fieldOf } from '../../utils/field.js'
import { type Api, date, dates, root } from './shared.js'

type Granularity = NonNullable<dateInput.Props['granularity']>
type MaxGranularity = NonNullable<dateInput.Props['maxGranularity']>

const controlledValue = (el: Element) => {
  if (!el.hasAttribute('value')) return undefined
  return dates(el, 'value') ?? []
}

const hourCycleOf = (el: Element) => num(el, 'hour-cycle') as dateInput.HourCycle | undefined

defineRoot<Api>({
  tag: root,
  machine: dateInput.machine,
  connect: dateInput.connect,

  attributes: [
    'value',
    'default-value',
    'min',
    'max',
    'locale',
    'time-zone',
    'granularity',
    'max-granularity',
    'hide-time-zone',
    'should-force-leading-zeros',
    'hour-cycle',
    'selection-mode',
    'disabled',
    'readonly',
    'required',
    'invalid',
    'name',
    'form',
  ],
  properties: ['createCalendar', 'unavailable', 'format', 'formatter', 'ids', 'translations'],
  state: {
    value: {
      get: (api) => api.value.map(String),
      set: (api, value: string[] | null, el) =>
        value?.length ? api.setValue(parseDateValues(value, str(el, 'time-zone'))) : api.clearValue(),
    },
  },
  props: (el) => ({
    field: fieldOf(el),
    value: controlledValue(el),
    defaultValue: dates(el, 'default-value'),
    min: date(el, 'min'),
    max: date(el, 'max'),
    locale: str(el, 'locale'),
    timeZone: str(el, 'time-zone'),
    granularity: str<Granularity>(el, 'granularity'),
    maxGranularity: str<MaxGranularity>(el, 'max-granularity'),
    hideTimeZone: el.hasAttribute('hide-time-zone'),
    shouldForceLeadingZeros: el.hasAttribute('should-force-leading-zeros'),
    hourCycle: hourCycleOf(el),
    selectionMode: str<dateInput.SelectionMode>(el, 'selection-mode'),
    disabled: el.hasAttribute('disabled'),
    readOnly: el.hasAttribute('readonly'),
    required: el.hasAttribute('required'),
    invalid: el.hasAttribute('invalid'),
    name: str(el, 'name'),
    form: str(el, 'form'),
  }),

  events: {
    onValueChange: 'valuechange',
    onPlaceholderChange: 'placeholderchange',
    onFocusChange: 'focuschange',
  },

  rootProps: (api) => api.getRootProps(),
})
