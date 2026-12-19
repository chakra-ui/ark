import { RadioGroup } from '@ark-ui/react/radio-group'
import styles from 'styles/radio-group.module.css'

export const ReadOnly = () => (
  <RadioGroup.Root className={styles.Root} defaultValue="yearly" readOnly>
    <RadioGroup.Label className={styles.Label}>Billing cycle (set by your admin)</RadioGroup.Label>
    {['Monthly', 'Yearly'].map((cycle) => (
      <RadioGroup.Item className={styles.Item} key={cycle} value={cycle.toLowerCase()}>
        <RadioGroup.ItemControl className={styles.ItemControl} />
        <RadioGroup.ItemText className={styles.ItemText}>{cycle}</RadioGroup.ItemText>
        <RadioGroup.ItemHiddenInput />
      </RadioGroup.Item>
    ))}
  </RadioGroup.Root>
)
