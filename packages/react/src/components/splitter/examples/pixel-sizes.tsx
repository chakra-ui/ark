import { Splitter } from '@ark-ui/react/splitter'
import styles from 'styles/splitter.module.css'

const files = ['app.tsx', 'routes.ts', 'theme.css', 'package.json']

export const PixelSizes = () => (
  <div className={styles.Layout}>
    <div className={styles.Toolbar}>
      <span>Resize the window or drag the corner: the sidebar keeps its width.</span>
    </div>
    <div className={styles.Resizable}>
      <Splitter.Root
        className={styles.Root}
        panels={[
          { id: 'files', minSize: '160px', maxSize: '320px', resizeBehavior: 'preserve-pixel-size' },
          { id: 'editor', minSize: 30 },
        ]}
        defaultSize={['220px', '100%']}
      >
        <Splitter.Panel className={styles.Pane} id="files">
          <h3 className={styles.PaneTitle}>Files</h3>
          {files.map((file, index) => (
            <div key={file} className={styles.PaneItem} data-current={index === 0 ? '' : undefined}>
              {file}
            </div>
          ))}
        </Splitter.Panel>
        <Splitter.ResizeTrigger className={styles.ResizeTrigger} id="files:editor" aria-label="Resize files">
          <Splitter.ResizeTriggerIndicator className={styles.ResizeTriggerIndicator} />
        </Splitter.ResizeTrigger>
        <Splitter.Panel className={styles.Pane} id="editor">
          <h3 className={styles.PaneTitle}>app.tsx</h3>
          <code>export const App = () =&gt; &lt;Router /&gt;</code>
        </Splitter.Panel>
      </Splitter.Root>
    </div>
  </div>
)
