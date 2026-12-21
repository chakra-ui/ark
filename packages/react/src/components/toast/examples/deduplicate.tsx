import { Portal } from '@ark-ui/react/portal'
import { Toast, Toaster, createToaster } from '@ark-ui/react/toast'
import { XIcon } from 'lucide-react'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/toast.module.css'

const toaster = createToaster({
  placement: 'bottom-end',
  gap: 24,
})

export const Deduplicate = () => {
  const [count, setCount] = useState(0)

  const addToCart = () => {
    const next = count + 1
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
      <button type="button" className={button.Root} onClick={addToCart}>
        Add to cart
      </button>
      <Portal>
        <Toaster toaster={toaster}>
          {(toast) => (
            <Toast.Root key={toast.id} className={styles.Root}>
              <Toast.Title className={styles.Title}>{toast.title}</Toast.Title>
              <Toast.Description className={styles.Description}>{toast.description}</Toast.Description>
              {toast.action && (
                <Toast.ActionTrigger className={styles.ActionTrigger}>{toast.action.label}</Toast.ActionTrigger>
              )}
              <Toast.CloseTrigger className={styles.CloseTrigger}>
                <XIcon />
              </Toast.CloseTrigger>
            </Toast.Root>
          )}
        </Toaster>
      </Portal>
    </div>
  )
}
