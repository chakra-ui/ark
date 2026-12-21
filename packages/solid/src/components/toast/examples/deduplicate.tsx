import { Portal } from '@solidjs/web'
import { Toast, Toaster, createToaster } from '@ark-ui/solid/toast'
import { XIcon } from 'lucide-solid'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/toast.module.css'

export const Deduplicate = () => {
  const toaster = createToaster({
    placement: 'bottom-end',
    gap: 24,
  })
  const [count, setCount] = createSignal(0)

  const addToCart = () => {
    const next = count() + 1
    setCount(next)
    toaster.create({
      id: 'cart',
      title: next === 1 ? '1 item in your cart' : `${next} items in your cart`,
      description: 'Trail running shoes, size 42',
      action: { label: 'View cart', onClick: () => {} },
    })
  }

  return (
    <div>
      <button type="button" class={button.Root} onClick={addToCart}>
        Add to cart
      </button>
      <Portal>
        <Toaster toaster={toaster}>
          {(toast) => (
            <Toast.Root class={styles.Root}>
              <Toast.Title class={styles.Title}>{toast().title}</Toast.Title>
              <Toast.Description class={styles.Description}>{toast().description}</Toast.Description>
              {toast().action && (
                <Toast.ActionTrigger class={styles.ActionTrigger}>{toast().action?.label}</Toast.ActionTrigger>
              )}
              <Toast.CloseTrigger class={styles.CloseTrigger}>
                <XIcon />
              </Toast.CloseTrigger>
            </Toast.Root>
          )}
        </Toaster>
      </Portal>
    </div>
  )
}
