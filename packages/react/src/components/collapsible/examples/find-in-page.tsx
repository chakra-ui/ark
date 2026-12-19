import { Collapsible } from '@ark-ui/react/collapsible'
import { ChevronRightIcon } from 'lucide-react'
import styles from 'styles/collapsible.module.css'

export const FindInPage = () => (
  <Collapsible.Root className={styles.Root} hiddenUntilFound>
    <Collapsible.Trigger className={styles.Trigger}>
      Release notes
      <Collapsible.Indicator className={styles.Indicator}>
        <ChevronRightIcon />
      </Collapsible.Indicator>
    </Collapsible.Trigger>
    <Collapsible.Content className={styles.Content}>
      <div className={styles.Body}>
        This release adds keyboard shortcuts, faster search and a new dark theme. Press Ctrl+F or Cmd+F and search for
        "keyboard" to reveal this text.
      </div>
    </Collapsible.Content>
  </Collapsible.Root>
)
