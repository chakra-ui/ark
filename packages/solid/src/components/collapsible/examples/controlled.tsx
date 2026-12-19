import { Collapsible } from '@ark-ui/solid/collapsible'
import { ChevronRightIcon } from 'lucide-solid'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/collapsible.module.css'

export const Controlled = () => {
  const [open, setOpen] = createSignal(false)

  return (
    <div class="stack">
      <button type="button" class={button.Root} onClick={() => setOpen(!open())}>
        {open() ? 'Hide details' : 'Show details'}
      </button>
      <Collapsible.Root class={styles.Root} open={open()} onOpenChange={(details) => setOpen(details.open)}>
        <Collapsible.Trigger class={styles.Trigger}>
          What is Ark UI?
          <Collapsible.Indicator class={styles.Indicator}>
            <ChevronRightIcon />
          </Collapsible.Indicator>
        </Collapsible.Trigger>
        <Collapsible.Content class={styles.Content}>
          <div class={styles.Body}>
            Ark UI is a headless component library for building accessible, high-quality UI components for React, Solid,
            Vue, and Svelte.
          </div>
        </Collapsible.Content>
      </Collapsible.Root>
    </div>
  )
}
