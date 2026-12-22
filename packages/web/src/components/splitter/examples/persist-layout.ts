import '@ark-ui/web/splitter'
import { createLocalStorage } from '@ark-ui/web/storage'

import button from 'styles/button.module.css'
import styles from 'styles/splitter.module.css'

const defaultLayout = [20, 35, 45]
const layoutStorage = createLocalStorage({ key: 'ark-demo:mail-layout', defaultValue: defaultLayout })

const resizeTrigger = (value: string, label: string) => /* html */ `
  <ark-splitter-resize-trigger class="${styles.ResizeTrigger}" value="${value}" aria-label="${label}">
    <ark-splitter-resize-trigger-indicator class="${styles.ResizeTriggerIndicator}"></ark-splitter-resize-trigger-indicator>
  </ark-splitter-resize-trigger>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <div class="${styles.Layout}">
      <div class="${styles.Toolbar}">
        <span>Drag a divider, then reload: the layout stays.</span>
        <button class="${button.Root}">Reset layout</button>
      </div>
      <ark-splitter class="${styles.Root}" default-size="${layoutStorage.get().join(', ')}">
        <ark-splitter-panel class="${styles.Pane}" value="folders" min-size="15">
          <h3 class="${styles.PaneTitle}">Folders</h3>
          <div class="${styles.PaneItem}" data-current>Inbox</div>
          <div class="${styles.PaneItem}">Sent</div>
          <div class="${styles.PaneItem}">Archive</div>
        </ark-splitter-panel>
        ${resizeTrigger('folders:messages', 'Resize folders')}
        <ark-splitter-panel class="${styles.Pane}" value="messages" min-size="25">
          <h3 class="${styles.PaneTitle}">Inbox</h3>
          <div class="${styles.PaneItem}" data-current>Quarterly review notes</div>
          <div class="${styles.PaneItem}">Design sync moved to Friday</div>
          <div class="${styles.PaneItem}">Your invoice for December</div>
        </ark-splitter-panel>
        ${resizeTrigger('messages:reader', 'Resize messages')}
        <ark-splitter-panel class="${styles.Pane}" value="reader" min-size="30">
          <h3 class="${styles.PaneTitle}">Quarterly review notes</h3>
          <p>Thanks for joining today. I've attached the slides and the action items we agreed on.</p>
        </ark-splitter-panel>
      </ark-splitter>
    </div>`

  const splitterEl = root.querySelector('ark-splitter')!

  splitterEl.addEventListener('resizeend', (event) => {
    const { size, reason } = (event as CustomEvent<{ size: number[]; reason?: string }>).detail
    if (reason !== 'script') layoutStorage.set(size)
  })

  root.querySelector('button')!.addEventListener('click', () => {
    splitterEl.api?.setSizes(defaultLayout)
    layoutStorage.remove()
  })
}
