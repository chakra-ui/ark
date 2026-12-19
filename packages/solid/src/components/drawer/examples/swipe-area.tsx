import { Drawer } from '@ark-ui/solid/drawer'
import { XIcon } from 'lucide-solid'
import styles from 'styles/drawer.module.css'

export const SwipeArea = () => (
  <Drawer.Root>
    <p class={styles.SwipeHint}>Swipe up from the bottom edge of the screen to open the drawer.</p>
    <Drawer.SwipeArea class={styles.SwipeArea} />
    <Drawer.Backdrop class={styles.Backdrop} />
    <Drawer.Positioner class={styles.Positioner}>
      <Drawer.Content class={styles.Content}>
        <Drawer.Grabber class={styles.Grabber}>
          <Drawer.GrabberIndicator class={styles.GrabberIndicator} />
        </Drawer.Grabber>
        <Drawer.Title class={styles.Title}>Opened by swiping</Drawer.Title>
        <Drawer.Description class={styles.Description}>
          Drag the drawer down or press Escape to close it.
        </Drawer.Description>
        <Drawer.CloseTrigger class={styles.CloseTrigger}>
          <XIcon />
        </Drawer.CloseTrigger>
      </Drawer.Content>
    </Drawer.Positioner>
  </Drawer.Root>
)
