import { SegmentGroup } from '@ark-ui/solid/segment-group'
import { For, Show, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/segment-group.module.css'

const plans = {
  monthly: { label: 'Monthly', price: '$12', period: 'per month' },
  yearly: { label: 'Yearly', price: '$115', period: 'per year, save 20%' },
}

type Billing = keyof typeof plans

export const Form = () => {
  const [billing, setBilling] = createSignal<Billing>('monthly')
  const [submitted, setSubmitted] = createSignal<string | null>(null)

  return (
    <form
      class={styles.Plan}
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))))
      }}
    >
      <SegmentGroup.Root
        class={styles.Root}
        name="billing"
        value={billing()}
        onValueChange={(details) => setBilling(details.value as Billing)}
      >
        <SegmentGroup.Label class={styles.Label}>Billing period</SegmentGroup.Label>
        <SegmentGroup.Indicator class={styles.Indicator} />
        <For each={Object.keys(plans) as Billing[]} keyed={false}>
          {(value) => (
            <SegmentGroup.Item class={styles.Item} value={value()}>
              <SegmentGroup.ItemText class={styles.ItemText}>{plans[value()].label}</SegmentGroup.ItemText>
            </SegmentGroup.Item>
          )}
        </For>
        <SegmentGroup.HiddenInput />
      </SegmentGroup.Root>

      <p class={styles.Price}>
        <strong>{plans[billing()].price}</strong> {plans[billing()].period}
      </p>

      <button class={button.Root} data-variant="solid" type="submit">
        Upgrade to Pro
      </button>
      <Show when={submitted()}>{(value) => <output>{value()}</output>}</Show>
    </form>
  )
}
