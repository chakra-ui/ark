import { Drawer } from '@ark-ui/solid/drawer'
import styles from 'styles/drawer.module.css'

export const ActionSheet = () => (
  <Drawer.Root>
    <Drawer.Trigger class={styles.Trigger}>Manage profile</Drawer.Trigger>
    <Drawer.Backdrop class={styles.Backdrop} />
    <Drawer.Positioner class={styles.Positioner}>
      <Drawer.Content class={styles.ActionSheet} draggable={false}>
        <div class={styles.ActionGroup}>
          <Drawer.Title class={styles.ActionTitle}>Profile actions</Drawer.Title>
          <Drawer.CloseTrigger class={styles.ActionButton}>Edit profile</Drawer.CloseTrigger>
          <Drawer.CloseTrigger class={styles.ActionButton}>Change avatar</Drawer.CloseTrigger>
          <Drawer.CloseTrigger class={styles.ActionButton} data-variant="danger">
            Delete account
          </Drawer.CloseTrigger>
        </div>
        <div class={styles.ActionGroup}>
          <Drawer.CloseTrigger class={styles.ActionButton} data-variant="cancel">
            Cancel
          </Drawer.CloseTrigger>
        </div>
      </Drawer.Content>
    </Drawer.Positioner>
  </Drawer.Root>
)
