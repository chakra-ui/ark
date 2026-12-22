<script setup lang="ts">
import { Splitter } from '@ark-ui/vue/splitter'
import styles from 'styles/splitter.module.css'

const files = ['app.tsx', 'routes.ts', 'theme.css', 'package.json']
</script>

<template>
  <div :class="styles.Layout">
    <div :class="styles.Toolbar">
      <span>Resize the window or drag the corner: the sidebar keeps its width.</span>
    </div>
    <div :class="styles.Resizable">
      <Splitter.Root
        :class="styles.Root"
        :panels="[
          { id: 'files', minSize: '160px', maxSize: '320px', resizeBehavior: 'preserve-pixel-size' },
          { id: 'editor', minSize: 30 },
        ]"
        :default-size="['220px', '100%']"
      >
        <Splitter.Panel :class="styles.Pane" id="files">
          <h3 :class="styles.PaneTitle">Files</h3>
          <div
            v-for="(file, index) in files"
            :key="file"
            :class="styles.PaneItem"
            :data-current="index === 0 ? '' : undefined"
          >
            {{ file }}
          </div>
        </Splitter.Panel>
        <Splitter.ResizeTrigger :class="styles.ResizeTrigger" id="files:editor" aria-label="Resize files">
          <Splitter.ResizeTriggerIndicator :class="styles.ResizeTriggerIndicator" />
        </Splitter.ResizeTrigger>
        <Splitter.Panel :class="styles.Pane" id="editor">
          <h3 :class="styles.PaneTitle">app.tsx</h3>
          <code>export const App = () =&gt; &lt;Router /&gt;</code>
        </Splitter.Panel>
      </Splitter.Root>
    </div>
  </div>
</template>
