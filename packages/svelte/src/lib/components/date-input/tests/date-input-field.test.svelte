<script lang="ts">
  import { DateInput } from '@ark-ui/svelte/date-input'
  import { Field, type FieldRootProps } from '@ark-ui/svelte/field'

  let props: FieldRootProps = $props()
</script>

<Field.Root {...props}>
  <Field.Label>Trip dates</Field.Label>
  <DateInput.Root selectionMode="range">
    <DateInput.Control>
      <DateInput.SegmentGroup index={0}>
        <DateInput.SegmentContext>
          {#snippet render(segment)}
            <DateInput.Segment {segment} />
          {/snippet}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
      <DateInput.SegmentGroup index={1}>
        <DateInput.SegmentContext>
          {#snippet render(segment)}
            <DateInput.Segment {segment} />
          {/snippet}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput index={0} />
    <DateInput.HiddenInput index={1} />
  </DateInput.Root>
  <Field.HelperText>Additional Info</Field.HelperText>
  <Field.ErrorText>Error Info</Field.ErrorText>
</Field.Root>
