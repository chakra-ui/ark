import { SegmentGroup } from '@ark-ui/react/segment-group'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/segment-group.module.css'

const plans = {
  monthly: { label: 'Monthly', price: '$12', period: 'per month' },
  yearly: { label: 'Yearly', price: '$115', period: 'per year, save 20%' },
}

type Billing = keyof typeof plans

export const Form = () => {
  const [billing, setBilling] = useState<Billing>('monthly')
  const [submitted, setSubmitted] = useState<string | null>(null)

  return (
    <form
      className={styles.Plan}
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))))
      }}
    >
      <SegmentGroup.Root
        className={styles.Root}
        name="billing"
        value={billing}
        onValueChange={(details) => setBilling(details.value as Billing)}
      >
        <SegmentGroup.Label className={styles.Label}>Billing period</SegmentGroup.Label>
        <SegmentGroup.Indicator className={styles.Indicator} />
        {(Object.keys(plans) as Billing[]).map((value) => (
          <SegmentGroup.Item className={styles.Item} key={value} value={value}>
            <SegmentGroup.ItemText className={styles.ItemText}>{plans[value].label}</SegmentGroup.ItemText>
          </SegmentGroup.Item>
        ))}
        <SegmentGroup.HiddenInput />
      </SegmentGroup.Root>

      <p className={styles.Price}>
        <strong>{plans[billing].price}</strong> {plans[billing].period}
      </p>

      <button className={button.Root} data-variant="solid" type="submit">
        Upgrade to Pro
      </button>
      {submitted && <output>{submitted}</output>}
    </form>
  )
}
