<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'
  import button from 'styles/button.module.css'
  import styles from 'styles/segment-group.module.css'

  const plans = {
    monthly: { label: 'Monthly', price: '$12', period: 'per month' },
    yearly: { label: 'Yearly', price: '$115', period: 'per year, save 20%' },
  }

  type Billing = keyof typeof plans

  let billing = $state<Billing>('monthly')
  let submitted = $state<string | null>(null)

  const onsubmit = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault()
    submitted = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)))
  }
</script>

<form class={styles.Plan} {onsubmit}>
  <SegmentGroup.Root
    class={styles.Root}
    name="billing"
    value={billing}
    onValueChange={(details) => (billing = details.value as Billing)}
  >
    <SegmentGroup.Label class={styles.Label}>Billing period</SegmentGroup.Label>
    <SegmentGroup.Indicator class={styles.Indicator} />
    {#each Object.entries(plans) as [value, plan]}
      <SegmentGroup.Item class={styles.Item} {value}>
        <SegmentGroup.ItemText class={styles.ItemText}>{plan.label}</SegmentGroup.ItemText>
      </SegmentGroup.Item>
    {/each}
    <SegmentGroup.HiddenInput />
  </SegmentGroup.Root>

  <p class={styles.Price}>
    <strong>{plans[billing].price}</strong>
    {plans[billing].period}
  </p>

  <button class={button.Root} data-variant="solid" type="submit">Upgrade to Pro</button>
  {#if submitted}
    <output>{submitted}</output>
  {/if}
</form>
