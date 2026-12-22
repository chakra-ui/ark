<script lang="ts">
  import { DateInput } from '@ark-ui/svelte/date-input'
  import { getLocalTimeZone, today } from '@internationalized/date'
  import button from 'styles/button.module.css'
  import styles from 'styles/date-input.module.css'

  const now = today(getLocalTimeZone())
  let submitted = $state<Record<string, FormDataEntryValue> | null>(null)

  const onsubmit = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault()
    submitted = Object.fromEntries(new FormData(event.currentTarget))
  }
</script>

<form class={styles.Form} {onsubmit} onreset={() => (submitted = null)}>
  <DateInput.Root class={styles.Root} name="birthDate" required max={now}>
    <DateInput.Label class={styles.Label}>Date of birth</DateInput.Label>
    <DateInput.Control class={styles.Control}>
      <DateInput.SegmentGroup class={styles.SegmentGroup}>
        <DateInput.SegmentContext>
          {#snippet render(segment)}
            <DateInput.Segment class={styles.Segment} {segment} />
          {/snippet}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput />
  </DateInput.Root>

  <DateInput.Root class={styles.Root} name="passportExpiry" required min={now}>
    <DateInput.Label class={styles.Label}>Passport expiry</DateInput.Label>
    <DateInput.Control class={styles.Control}>
      <DateInput.SegmentGroup class={styles.SegmentGroup}>
        <DateInput.SegmentContext>
          {#snippet render(segment)}
            <DateInput.Segment class={styles.Segment} {segment} />
          {/snippet}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput />
  </DateInput.Root>

  <div class={styles.Actions}>
    <button class={button.Root} data-variant="solid" type="submit">Save traveler</button>
    <button class={button.Root} type="reset">Reset</button>
  </div>
  {#if submitted}
    <output>{JSON.stringify(submitted)}</output>
  {/if}
</form>
