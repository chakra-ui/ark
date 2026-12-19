<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'
  import { ChevronDownIcon, ChevronUpIcon } from 'lucide-svelte'
  import button from 'styles/button.module.css'
  import styles from 'styles/number-input.module.css'

  const pricePerSeat = 12
  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

  let seats = $state<number | null>(5)
</script>

<div class="stack">
  <NumberInput.Root class={styles.Root} min={1} max={50} bind:value={seats}>
    <NumberInput.Label class={styles.Label}>Seats</NumberInput.Label>
    <NumberInput.Control class={styles.Control}>
      <NumberInput.Input class={styles.Input} />
      <div class={styles.TriggerGroup}>
        <NumberInput.IncrementTrigger class={styles.IncrementTrigger}>
          <ChevronUpIcon />
        </NumberInput.IncrementTrigger>
        <NumberInput.DecrementTrigger class={styles.DecrementTrigger}>
          <ChevronDownIcon />
        </NumberInput.DecrementTrigger>
      </div>
    </NumberInput.Control>
  </NumberInput.Root>
  <output>Monthly total: {seats === null ? '—' : currency.format(seats * pricePerSeat)}</output>
  <button type="button" class={button.Root} onclick={() => (seats = 5)}>Reset to 5 seats</button>
</div>
