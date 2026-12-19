import { Accordion } from '@ark-ui/solid/accordion'
import { ChevronDownIcon } from 'lucide-solid'
import { For } from 'solid-js'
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
  <Accordion.Root class={styles.Root} multiple hiddenUntilFound>
    <For each={items}>
      {(item) => (
        <Accordion.Item class={styles.Item} value={item.value}>
          <Accordion.ItemHeader class={styles.ItemHeader}>
            <Accordion.ItemTrigger class={styles.ItemTrigger}>
              {item.title}
              <Accordion.ItemIndicator class={styles.ItemIndicator}>
                <ChevronDownIcon />
              </Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
          </Accordion.ItemHeader>
          <Accordion.ItemContent class={styles.ItemContent}>
            <div class={styles.ItemBody}>{item.content}</div>
          </Accordion.ItemContent>
        </Accordion.Item>
      )}
    </For>
  </Accordion.Root>
)
