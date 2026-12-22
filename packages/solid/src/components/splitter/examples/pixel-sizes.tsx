import { Splitter } from '@ark-ui/solid/splitter'
import { For } from 'solid-js'
import styles from 'styles/splitter.module.css'

const files = ['app.tsx', 'routes.ts', 'theme.css', 'package.json']

export const PixelSizes = () => (
  <div class={styles.Layout}>
    <div class={styles.Toolbar}>
      <span>Resize the window or drag the corner: the sidebar keeps its width.</span>
    </div>
    <div class={styles.Resizable}>
      <Splitter.Root
        class={styles.Root}
        panels={[
          { id: 'files', minSize: '160px', maxSize: '320px', resizeBehavior: 'preserve-pixel-size' },
          { id: 'editor', minSize: 30 },
        ]}
        defaultSize={['220px', '100%']}
      >
        <Splitter.Panel class={styles.Pane} id="files">
          <h3 class={styles.PaneTitle}>Files</h3>
          <For each={files}>
            {(file, index) => (
              <div class={styles.PaneItem} data-current={index() === 0 ? '' : undefined}>
                {file}
              </div>
            )}
          </For>
        </Splitter.Panel>
        <Splitter.ResizeTrigger class={styles.ResizeTrigger} id="files:editor" aria-label="Resize files">
          <Splitter.ResizeTriggerIndicator class={styles.ResizeTriggerIndicator} />
        </Splitter.ResizeTrigger>
        <Splitter.Panel class={styles.Pane} id="editor">
          <h3 class={styles.PaneTitle}>app.tsx</h3>
          <code>export const App = () =&gt; &lt;Router /&gt;</code>
        </Splitter.Panel>
      </Splitter.Root>
    </div>
  </div>
)
