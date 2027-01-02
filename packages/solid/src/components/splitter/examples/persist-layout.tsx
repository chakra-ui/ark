import { Splitter, useSplitter } from '@ark-ui/solid/splitter'
import { createLocalStorage, useStorage } from '@ark-ui/solid/storage'
import { untrack } from 'solid-js'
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
    defaultSize: untrack(layout.value),
    onResizeEnd: (details) => {
      if (details.reason !== 'script') layout.set(details.size)
    },
  })

  const reset = () => {
    splitter().setSizes(defaultLayout)
    layout.remove()
  }

  return (
    <div class={styles.Layout}>
      <div class={styles.Toolbar}>
        <span>Drag a divider, then reload: the layout stays.</span>
        <button class={button.Root} onClick={reset}>
          Reset layout
        </button>
      </div>
      <Splitter.RootProvider class={styles.Root} value={splitter}>
        <Splitter.Panel class={styles.Pane} id="folders">
          <h3 class={styles.PaneTitle}>Folders</h3>
          <div class={styles.PaneItem} data-current="">
            Inbox
          </div>
          <div class={styles.PaneItem}>Sent</div>
          <div class={styles.PaneItem}>Archive</div>
        </Splitter.Panel>
        <Splitter.ResizeTrigger class={styles.ResizeTrigger} id="folders:messages" aria-label="Resize folders">
          <Splitter.ResizeTriggerIndicator class={styles.ResizeTriggerIndicator} />
        </Splitter.ResizeTrigger>
        <Splitter.Panel class={styles.Pane} id="messages">
          <h3 class={styles.PaneTitle}>Inbox</h3>
          <div class={styles.PaneItem} data-current="">
            Quarterly review notes
          </div>
          <div class={styles.PaneItem}>Design sync moved to Friday</div>
          <div class={styles.PaneItem}>Your invoice for December</div>
        </Splitter.Panel>
        <Splitter.ResizeTrigger class={styles.ResizeTrigger} id="messages:reader" aria-label="Resize messages">
          <Splitter.ResizeTriggerIndicator class={styles.ResizeTriggerIndicator} />
        </Splitter.ResizeTrigger>
        <Splitter.Panel class={styles.Pane} id="reader">
          <h3 class={styles.PaneTitle}>Quarterly review notes</h3>
          <p>Thanks for joining today. I've attached the slides and the action items we agreed on.</p>
        </Splitter.Panel>
      </Splitter.RootProvider>
    </div>
  )
}
