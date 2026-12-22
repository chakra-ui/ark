import { Splitter, useSplitter } from '@ark-ui/react/splitter'
import { createLocalStorage, useStorage } from '@ark-ui/react/storage'
import button from 'styles/button.module.css'
import styles from 'styles/splitter.module.css'

const defaultLayout = [20, 35, 45]
const layoutStorage = createLocalStorage({ key: 'ark-demo:mail-layout', defaultValue: defaultLayout })

export const PersistLayout = () => {
  const layout = useStorage({ storage: layoutStorage })

  const splitter = useSplitter({
    panels: [
      { id: 'folders', minSize: 15 },
      { id: 'messages', minSize: 25 },
      { id: 'reader', minSize: 30 },
    ],
    defaultSize: layout.value,
    onResizeEnd: (details) => {
      if (details.reason !== 'script') layout.set(details.size)
    },
  })

  const reset = () => {
    splitter.setSizes(defaultLayout)
    layout.remove()
  }

  return (
    <div className={styles.Layout}>
      <div className={styles.Toolbar}>
        <span>Drag a divider, then reload: the layout stays.</span>
        <button className={button.Root} onClick={reset}>
          Reset layout
        </button>
      </div>
      <Splitter.RootProvider className={styles.Root} value={splitter}>
        <Splitter.Panel className={styles.Pane} id="folders">
          <h3 className={styles.PaneTitle}>Folders</h3>
          <div className={styles.PaneItem} data-current="">
            Inbox
          </div>
          <div className={styles.PaneItem}>Sent</div>
          <div className={styles.PaneItem}>Archive</div>
        </Splitter.Panel>
        <Splitter.ResizeTrigger className={styles.ResizeTrigger} id="folders:messages" aria-label="Resize folders">
          <Splitter.ResizeTriggerIndicator className={styles.ResizeTriggerIndicator} />
        </Splitter.ResizeTrigger>
        <Splitter.Panel className={styles.Pane} id="messages">
          <h3 className={styles.PaneTitle}>Inbox</h3>
          <div className={styles.PaneItem} data-current="">
            Quarterly review notes
          </div>
          <div className={styles.PaneItem}>Design sync moved to Friday</div>
          <div className={styles.PaneItem}>Your invoice for December</div>
        </Splitter.Panel>
        <Splitter.ResizeTrigger className={styles.ResizeTrigger} id="messages:reader" aria-label="Resize messages">
          <Splitter.ResizeTriggerIndicator className={styles.ResizeTriggerIndicator} />
        </Splitter.ResizeTrigger>
        <Splitter.Panel className={styles.Pane} id="reader">
          <h3 className={styles.PaneTitle}>Quarterly review notes</h3>
          <p>Thanks for joining today. I've attached the slides and the action items we agreed on.</p>
        </Splitter.Panel>
      </Splitter.RootProvider>
    </div>
  )
}
