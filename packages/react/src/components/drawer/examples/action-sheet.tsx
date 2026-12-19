import { Drawer } from '@ark-ui/react/drawer'
import styles from 'styles/drawer.module.css'

export const ActionSheet = () => (
  <Drawer.Root>
    <Drawer.Trigger className={styles.Trigger}>Manage profile</Drawer.Trigger>
    <Drawer.Backdrop className={styles.Backdrop} />
    <Drawer.Positioner className={styles.Positioner}>
      <Drawer.Content className={styles.ActionSheet} draggable={false}>
        <div className={styles.ActionGroup}>
          <Drawer.Title className={styles.ActionTitle}>Profile actions</Drawer.Title>
          <Drawer.CloseTrigger className={styles.ActionButton}>Edit profile</Drawer.CloseTrigger>
          <Drawer.CloseTrigger className={styles.ActionButton}>Change avatar</Drawer.CloseTrigger>
          <Drawer.CloseTrigger className={styles.ActionButton} data-variant="danger">
            Delete account
          </Drawer.CloseTrigger>
        </div>
        <div className={styles.ActionGroup}>
          <Drawer.CloseTrigger className={styles.ActionButton} data-variant="cancel">
            Cancel
          </Drawer.CloseTrigger>
        </div>
      </Drawer.Content>
    </Drawer.Positioner>
  </Drawer.Root>
)
