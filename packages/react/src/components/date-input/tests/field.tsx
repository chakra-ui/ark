import { DateInput } from '@ark-ui/react/date-input'
import { Field } from '@ark-ui/react/field'

export const DateInputWithField = (props: Field.RootProps) => (
  <Field.Root {...props}>
    <Field.Label>Trip dates</Field.Label>
    <DateInput.Root selectionMode="range">
      <DateInput.Control>
        <DateInput.SegmentGroup index={0}>
          <DateInput.SegmentContext>{(segment) => <DateInput.Segment segment={segment} />}</DateInput.SegmentContext>
        </DateInput.SegmentGroup>
        <DateInput.SegmentGroup index={1}>
          <DateInput.SegmentContext>{(segment) => <DateInput.Segment segment={segment} />}</DateInput.SegmentContext>
        </DateInput.SegmentGroup>
      </DateInput.Control>
      <DateInput.HiddenInput index={0} />
      <DateInput.HiddenInput index={1} />
    </DateInput.Root>
    <Field.HelperText>Additional Info</Field.HelperText>
    <Field.ErrorText>Error Info</Field.ErrorText>
  </Field.Root>
)

export const DateInputWithFieldItem = () => (
  <Field.Root>
    <Field.Item value="start">
      <DateInput.Root>
        <DateInput.Label>Departure</DateInput.Label>
        <DateInput.SegmentGroup />
      </DateInput.Root>
    </Field.Item>
  </Field.Root>
)
