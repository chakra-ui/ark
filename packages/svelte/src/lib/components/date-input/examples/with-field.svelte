<script lang="ts">
  import { DateInput } from '@ark-ui/svelte/date-input'
  import { Field } from '@ark-ui/svelte/field'
  import field from 'styles/field.module.css'
  import styles from 'styles/date-input.module.css'
</script>

<Field.Root class={field.Root}>
  <Field.Label class={field.Label}>Trip dates</Field.Label>

  <DateInput.Root class={styles.Root} selectionMode="range">
    <DateInput.Control class={styles.Control}>
      <DateInput.SegmentGroup index={0} class={styles.SegmentGroup}>
        <DateInput.SegmentContext>
          {#snippet render(segment)}
            <DateInput.Segment class={styles.Segment} {segment} />
          {/snippet}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
      <span>→</span>
      <DateInput.SegmentGroup index={1} class={styles.SegmentGroup}>
        <DateInput.SegmentContext>
          {#snippet render(segment)}
            <DateInput.Segment class={styles.Segment} {segment} />
          {/snippet}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput index={0} />
    <DateInput.HiddenInput index={1} />
  </DateInput.Root>
  <Field.HelperText class={field.HelperText}>Pick the first and last day</Field.HelperText>
  <Field.ErrorText class={field.ErrorText}>Choose your trip dates</Field.ErrorText>
</Field.Root>
