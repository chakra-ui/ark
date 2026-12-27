import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as BasicExample } from './examples/basic.js'
import { mount as ControlledExample } from './examples/controlled.js'
import { mount as DefaultValueExample } from './examples/default-value.js'
import { mount as DisabledExample } from './examples/disabled.js'
import { mount as FormExample } from './examples/form.js'
import { mount as GranularityExample } from './examples/granularity.js'
import { mount as InvalidExample } from './examples/invalid.js'
import { mount as LeadingZerosExample } from './examples/leading-zeros.js'
import { mount as LocalizedExample } from './examples/localized.js'
import { mount as MinMaxExample } from './examples/min-max.js'
import { mount as RangeExample } from './examples/range.js'
import { mount as ReadOnlyExample } from './examples/read-only.js'
import { mount as RtlExample } from './examples/rtl.js'
import { mount as TimeOnlyExample } from './examples/time-only.js'
import { mount as TimeZoneExample } from './examples/time-zone.js'
import { mount as UnavailableDatesExample } from './examples/unavailable-dates.js'
import { mount as WithClearButtonExample } from './examples/with-clear-button.js'
import { mount as WithDatePickerExample } from './examples/with-date-picker.js'
import { mount as HourCycleExample } from './examples/hour-cycle.js'
import { mount as WithFieldExample } from './examples/with-field.js'

const meta: Meta = { title: 'Components / Date Input' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const Controlled: StoryObj = { name: 'Controlled', render: renderExample(ControlledExample) }

export const DefaultValue: StoryObj = { name: 'Default Value', render: renderExample(DefaultValueExample) }

export const Disabled: StoryObj = { name: 'Disabled', render: renderExample(DisabledExample) }

export const Form: StoryObj = { name: 'Form', render: renderExample(FormExample) }

export const Granularity: StoryObj = { name: 'Granularity', render: renderExample(GranularityExample) }

export const Invalid: StoryObj = { name: 'Invalid', render: renderExample(InvalidExample) }

export const LeadingZeros: StoryObj = { name: 'Leading Zeros', render: renderExample(LeadingZerosExample) }

export const Localized: StoryObj = { name: 'Localized', render: renderExample(LocalizedExample) }

export const MinMax: StoryObj = { name: 'Min Max', render: renderExample(MinMaxExample) }

export const Range: StoryObj = { name: 'Range', render: renderExample(RangeExample) }

export const ReadOnly: StoryObj = { name: 'Read Only', render: renderExample(ReadOnlyExample) }

export const RTL: StoryObj = { name: 'RTL', render: renderExample(RtlExample) }

export const TimeOnly: StoryObj = { name: 'Time Only', render: renderExample(TimeOnlyExample) }

export const TimeZone: StoryObj = { name: 'Time Zone', render: renderExample(TimeZoneExample) }

export const UnavailableDates: StoryObj = { name: 'Unavailable Dates', render: renderExample(UnavailableDatesExample) }

export const WithClearButton: StoryObj = {
  name: 'With Clear Button',
  render: renderExample(WithClearButtonExample),
}

export const WithDatePicker: StoryObj = {
  name: 'With Date Picker',
  render: renderExample(WithDatePickerExample),
}

export const HourCycle: StoryObj = { name: 'Hour Cycle', render: renderExample(HourCycleExample) }

export const WithField: StoryObj = { name: 'With Field', render: renderExample(WithFieldExample) }
