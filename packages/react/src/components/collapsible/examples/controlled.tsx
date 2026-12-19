import { Collapsible } from '@ark-ui/react/collapsible'
import { ChevronRightIcon } from 'lucide-react'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/collapsible.module.css'

export const Controlled = () => {
  const [open, setOpen] = useState(false)

  return (
    <div className="stack">
      <button type="button" className={button.Root} onClick={() => setOpen(!open)}>
        {open ? 'Hide details' : 'Show details'}
      </button>
      <Collapsible.Root className={styles.Root} open={open} onOpenChange={(details) => setOpen(details.open)}>
        <Collapsible.Trigger className={styles.Trigger}>
          What is Ark UI?
          <Collapsible.Indicator className={styles.Indicator}>
            <ChevronRightIcon />
          </Collapsible.Indicator>
        </Collapsible.Trigger>
        <Collapsible.Content className={styles.Content}>
          <div className={styles.Body}>
            Ark UI is a headless component library for building accessible, high-quality UI components for React, Solid,
            Vue, and Svelte.
          </div>
        </Collapsible.Content>
      </Collapsible.Root>
    </div>
  )
}
