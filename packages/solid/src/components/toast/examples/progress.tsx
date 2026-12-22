import { Portal } from '@solidjs/web'
import { Toast, Toaster, createToaster } from '@ark-ui/solid/toast'
import { LinkIcon, XIcon } from 'lucide-solid'
import button from 'styles/button.module.css'
import styles from 'styles/toast.module.css'

const toaster = createToaster({
  placement: 'bottom-end',
  overlap: true,
  gap: 16,
})

export const Progress = () => {
  return (
    <div>
      <button
        type="button"
        class={button.Root}
        onClick={() =>
          toaster.create({
            title: 'Invite link copied',
            description: 'Anyone with the link can join the workspace.',
            duration: 6000,
          })
        }
      >
        <LinkIcon /> Copy invite link
      </button>

      <Portal>
        <Toaster toaster={toaster}>
          {(toast) => (
            <Toast.Root class={styles.Root}>
              <Toast.Title class={styles.Title}>{toast().title}</Toast.Title>
              <Toast.Description class={styles.Description}>{toast().description}</Toast.Description>
              <Toast.CloseTrigger class={styles.CloseTrigger}>
                <XIcon />
              </Toast.CloseTrigger>
              <div class={styles.Progress}>
                <div class={styles.ProgressBar} />
              </div>
            </Toast.Root>
          )}
        </Toaster>
      </Portal>
    </div>
  )
}
