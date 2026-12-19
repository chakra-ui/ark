import { Accordion } from '@ark-ui/react/accordion'
import { ChevronDownIcon } from 'lucide-react'
import styles from 'styles/accordion.module.css'

const items = [
  {
    value: 'shipping',
    title: 'How long does shipping take?',
    content: 'Orders arrive in 3 to 5 business days. Express delivery takes 1 to 2 business days.',
  },
  {
    value: 'returns',
    title: 'What is the return policy?',
    content: 'Return any unworn item within 30 days for a full refund.',
  },
  {
    value: 'warranty',
    title: 'Do products come with a warranty?',
    content: 'Every product has a two-year warranty against manufacturing defects.',
  },
]

export const FindInPage = () => (
  <Accordion.Root className={styles.Root} multiple hiddenUntilFound>
    {items.map((item) => (
      <Accordion.Item className={styles.Item} key={item.value} value={item.value}>
        <Accordion.ItemHeader className={styles.ItemHeader}>
          <Accordion.ItemTrigger className={styles.ItemTrigger}>
            {item.title}
            <Accordion.ItemIndicator className={styles.ItemIndicator}>
              <ChevronDownIcon />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
        </Accordion.ItemHeader>
        <Accordion.ItemContent className={styles.ItemContent}>
          <div className={styles.ItemBody}>{item.content}</div>
        </Accordion.ItemContent>
      </Accordion.Item>
    ))}
  </Accordion.Root>
)
