import { Drawer } from '@ark-ui/react/drawer'
import { XIcon } from 'lucide-react'
import styles from 'styles/drawer.module.css'

export const SwipeArea = () => (
  <Drawer.Root>
    <p className={styles.SwipeHint}>Swipe up from the bottom edge of the screen to open the drawer.</p>
    <Drawer.SwipeArea className={styles.SwipeArea} />
    <Drawer.Backdrop className={styles.Backdrop} />
    <Drawer.Positioner className={styles.Positioner}>
      <Drawer.Content className={styles.Content}>
        <Drawer.Grabber className={styles.Grabber}>
          <Drawer.GrabberIndicator className={styles.GrabberIndicator} />
        </Drawer.Grabber>
        <Drawer.Title className={styles.Title}>Opened by swiping</Drawer.Title>
        <Drawer.Description className={styles.Description}>
          Drag the drawer down or press Escape to close it.
        </Drawer.Description>
        <Drawer.CloseTrigger className={styles.CloseTrigger}>
          <XIcon />
        </Drawer.CloseTrigger>
      </Drawer.Content>
    </Drawer.Positioner>
  </Drawer.Root>
)
