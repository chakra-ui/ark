import { RadioGroup } from '@ark-ui/react/radio-group'
import styles from 'styles/radio-group.module.css'

const sizes = [
  { value: 'small', name: 'Small', specs: '2 vCPU · 4 GB RAM', price: '$12/mo' },
  { value: 'medium', name: 'Medium', specs: '4 vCPU · 8 GB RAM', price: '$24/mo' },
  { value: 'large', name: 'Large', specs: '8 vCPU · 16 GB RAM', price: '$48/mo' },
]

export const ChoiceCards = () => (
  <RadioGroup.Root className={styles.Root} defaultValue="medium" name="server-size">
    <RadioGroup.Label className={styles.Label}>Server size</RadioGroup.Label>
    <div className={styles.Cards}>
      {sizes.map((size) => (
        <RadioGroup.Item className={styles.Card} key={size.value} value={size.value}>
          <span className={styles.CardBody}>
            <RadioGroup.ItemText className={styles.CardTitle}>{size.name}</RadioGroup.ItemText>
            <span className={styles.CardSpecs}>{size.specs}</span>
          </span>
          <span className={styles.CardPrice}>{size.price}</span>
          <RadioGroup.ItemControl className={styles.ItemControl} />
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      ))}
    </div>
  </RadioGroup.Root>
)
