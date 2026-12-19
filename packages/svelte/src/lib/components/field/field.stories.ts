import type { Meta } from '@storybook/svelte'

import DisabledExample from './examples/disabled.svelte'
import InputExample from './examples/input.svelte'
import InputControlledExample from './examples/input-controlled.svelte'
import InvalidExample from './examples/invalid.svelte'
import ReactiveInvalidExample from './examples/reactive-invalid.svelte'
import RequiredExample from './examples/required.svelte'
import IndicatorExample from './examples/indicator.svelte'
import ValidationExample from './examples/validation.svelte'
import CustomValidationExample from './examples/custom-validation.svelte'
import ServerErrorsExample from './examples/server-errors.svelte'
import RootProviderExample from './examples/root-provider.svelte'
import SelectExample from './examples/select.svelte'
import SelectControlledExample from './examples/select-controlled.svelte'
import TextareaAutoresizeExample from './examples/textarea-autoresize.svelte'
import TextareaExample from './examples/textarea.svelte'
import TextareaControlledExample from './examples/textarea-controlled.svelte'
import CustomControlExample from './examples/custom-control.svelte'
import SchemaValidationExample from './examples/schema-validation.svelte'
import AsyncValidationExample from './examples/async-validation.svelte'
import FormLibraryExample from './examples/form-library.svelte'

const meta: Meta = {
  title: 'Components/Field',
}

export default meta

export const Input = {
  render: () => ({
    Component: InputExample,
  }),
}

export const InputControlled = {
  render: () => ({
    Component: InputControlledExample,
  }),
}

export const Invalid = {
  render: () => ({
    Component: InvalidExample,
  }),
}

export const ReactiveInvalid = {
  render: () => ({
    Component: ReactiveInvalidExample,
  }),
}

export const Required = {
  render: () => ({
    Component: RequiredExample,
  }),
}

export const Indicator = {
  render: () => ({
    Component: IndicatorExample,
  }),
}

export const Validation = {
  render: () => ({
    Component: ValidationExample,
  }),
}

export const CustomValidation = {
  render: () => ({
    Component: CustomValidationExample,
  }),
}

export const ServerErrors = {
  render: () => ({
    Component: ServerErrorsExample,
  }),
}

export const Textarea = {
  render: () => ({
    Component: TextareaExample,
  }),
}

export const TextareaControlled = {
  render: () => ({
    Component: TextareaControlledExample,
  }),
}

export const TextareaAutoresize = {
  render: () => ({
    Component: TextareaAutoresizeExample,
  }),
}

export const Select = {
  render: () => ({
    Component: SelectExample,
  }),
}

export const SelectControlled = {
  render: () => ({
    Component: SelectControlledExample,
  }),
}

export const Disabled = {
  render: () => ({
    Component: DisabledExample,
  }),
}

export const CustomControl = {
  render: () => ({
    Component: CustomControlExample,
  }),
}

export const RootProvider = {
  render: () => ({
    Component: RootProviderExample,
  }),
}

export const SchemaValidation = {
  render: () => ({
    Component: SchemaValidationExample,
  }),
}

export const AsyncValidation = {
  render: () => ({
    Component: AsyncValidationExample,
  }),
}

export const FormLibrary = {
  render: () => ({
    Component: FormLibraryExample,
  }),
}
