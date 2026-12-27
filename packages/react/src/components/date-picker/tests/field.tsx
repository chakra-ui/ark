import { DatePicker } from '@ark-ui/react/date-picker'
import { Field } from '@ark-ui/react/field'

export const DatePickerWithField = (props: Field.RootProps) => (
  <Field.Root {...props}>
    <Field.Label>Trip dates</Field.Label>
    <DatePicker.Root selectionMode="range">
      <DatePicker.Control>
        <DatePicker.Input index={0} />
        <DatePicker.Input index={1} />
        <DatePicker.Trigger>Open calendar</DatePicker.Trigger>
      </DatePicker.Control>
    </DatePicker.Root>
    <Field.HelperText>Additional Info</Field.HelperText>
    <Field.ErrorText>Error Info</Field.ErrorText>
  </Field.Root>
)

export const DatePickerWithFieldItem = () => (
  <Field.Root>
    <Field.Label>Trip</Field.Label>
    <Field.Item value="start">
      <Field.Label>Departure</Field.Label>
      <DatePicker.Root>
        <DatePicker.Input />
      </DatePicker.Root>
    </Field.Item>
  </Field.Root>
)
