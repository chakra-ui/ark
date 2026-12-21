import { Portal } from '@ark-ui/react/portal'
import { Toast, Toaster, createToaster } from '@ark-ui/react/toast'
import { XIcon } from 'lucide-react'
import button from 'styles/button.module.css'
import styles from 'styles/toast.module.css'

const toaster = createToaster({
  placement: 'bottom-end',
  gap: 24,
})

const deploys = [
  { branch: 'main', commit: 'a1b2c3d', message: 'Fix checkout total', author: 'Ana Lima' },
  { branch: 'feat/search', commit: '9f8e7d6', message: 'Add search filters', author: 'Jon Park' },
]

let deployCount = 0

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')

export const CustomData = () => {
  const deploy = () => {
    const meta = deploys[deployCount++ % deploys.length]
    toaster.create({
      title: 'Deployed to production',
      meta,
      action: { label: 'View logs', onClick: () => {} },
    })
  }

  return (
    <div>
      <button type="button" className={button.Root} onClick={deploy}>
        Deploy
      </button>
      <Portal>
        <Toaster toaster={toaster}>
          {(toast) => (
            <Toast.Root key={toast.id} className={styles.Root}>
              <Toast.Title className={styles.Title}>{toast.title}</Toast.Title>
              {toast.meta && (
                <div className={styles.Deploy}>
                  <span className={styles.Avatar} aria-hidden="true">
                    {initials(toast.meta.author)}
                  </span>
                  <div>
                    <p className={styles.DeployCommit}>
                      <code>{toast.meta.commit}</code> {toast.meta.message}
                    </p>
                    <p className={styles.DeployInfo}>
                      {toast.meta.branch} · {toast.meta.author}
                    </p>
                  </div>
                </div>
              )}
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
