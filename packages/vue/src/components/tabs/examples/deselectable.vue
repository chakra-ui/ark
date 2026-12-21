<script setup lang="ts">
import { Tabs } from '@ark-ui/vue/tabs'
import { FileIcon, FolderIcon, GitForkIcon, SearchIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import styles from 'styles/tabs.module.css'

const files = ['src/app.tsx', 'src/routes.tsx', 'src/styles.css', 'package.json']

const changes = [
  { file: 'src/app.tsx', status: 'M' },
  { file: 'src/routes.tsx', status: 'A' },
]

const code = 'export function App() {\n  return <Routes />\n}'

const panel = ref<string | null>('explorer')
</script>

<template>
  <Tabs.Root :class="styles.Workbench" orientation="vertical" deselectable v-model="panel">
    <Tabs.List :class="styles.ActivityBar" aria-label="Side bar">
      <Tabs.Trigger :class="styles.Trigger" value="explorer" aria-label="Explorer">
        <FolderIcon />
      </Tabs.Trigger>
      <Tabs.Trigger :class="styles.Trigger" value="search" aria-label="Search">
        <SearchIcon />
      </Tabs.Trigger>
      <Tabs.Trigger :class="styles.Trigger" value="changes" aria-label="Source control">
        <GitForkIcon />
      </Tabs.Trigger>
    </Tabs.List>

    <Tabs.Content :class="styles.SidePanel" value="explorer">
      <h3 :class="styles.PanelTitle">Explorer</h3>
      <span v-for="file in files" :key="file" :class="styles.FileRow">
        <FileIcon />
        {{ file }}
      </span>
    </Tabs.Content>
    <Tabs.Content :class="styles.SidePanel" value="search">
      <h3 :class="styles.PanelTitle">Search</h3>
      <input :class="styles.SearchInput" placeholder="Search files" aria-label="Search files" />
    </Tabs.Content>
    <Tabs.Content :class="styles.SidePanel" value="changes">
      <h3 :class="styles.PanelTitle">Source control</h3>
      <span v-for="change in changes" :key="change.file" :class="styles.FileRow">
        <FileIcon />
        {{ change.file }}
        <span :class="styles.FileStatus">{{ change.status }}</span>
      </span>
    </Tabs.Content>

    <div :class="styles.Editor">
      <div :class="styles.EditorTab">src/app.tsx</div>
      <pre :class="styles.EditorBody">{{ code }}</pre>
    </div>
  </Tabs.Root>
</template>
