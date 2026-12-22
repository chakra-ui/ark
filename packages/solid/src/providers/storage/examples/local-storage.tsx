import { createLocalStorage, useStorage } from '@ark-ui/solid/storage'
import { Show } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/storage.module.css'

const announcement = createLocalStorage({ key: 'ark-demo:shortcuts-banner-dismissed', defaultValue: false })

export const LocalStorage = () => {
  const dismissed = useStorage({ storage: announcement })

  return (
    <Show
      when={!dismissed.value()}
      fallback={
        <button class={button.Root} onClick={() => dismissed.remove()}>
          Show the announcement again
        </button>
      }
    >
      <div class={styles.Banner}>
        <p>
          <strong>New:</strong> press ⌘K to search from anywhere.
        </p>
        <button class={button.Root} onClick={() => dismissed.set(true)}>
          Dismiss
        </button>
      </div>
    </Show>
  )
}
