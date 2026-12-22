import '@ark-ui/web/splitter'

import styles from 'styles/splitter.module.css'

const files = ['app.tsx', 'routes.ts', 'theme.css', 'package.json']

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <div class="${styles.Layout}">
      <div class="${styles.Toolbar}">
        <span>Resize the window or drag the corner: the sidebar keeps its width.</span>
      </div>
      <div class="${styles.Resizable}">
        <ark-splitter class="${styles.Root}" default-size="220px, 100%">
          <ark-splitter-panel
            class="${styles.Pane}"
            value="files"
            min-size="160px"
            max-size="320px"
            resize-behavior="preserve-pixel-size"
          >
            <h3 class="${styles.PaneTitle}">Files</h3>
            ${files.map((file, index) => `<div class="${styles.PaneItem}"${index === 0 ? ' data-current' : ''}>${file}</div>`).join('')}
          </ark-splitter-panel>
          <ark-splitter-resize-trigger class="${styles.ResizeTrigger}" value="files:editor" aria-label="Resize files">
            <ark-splitter-resize-trigger-indicator class="${styles.ResizeTriggerIndicator}"></ark-splitter-resize-trigger-indicator>
          </ark-splitter-resize-trigger>
          <ark-splitter-panel class="${styles.Pane}" value="editor" min-size="30">
            <h3 class="${styles.PaneTitle}">app.tsx</h3>
            <code>export const App = () =&gt; &lt;Router /&gt;</code>
          </ark-splitter-panel>
        </ark-splitter>
      </div>
    </div>`
}
