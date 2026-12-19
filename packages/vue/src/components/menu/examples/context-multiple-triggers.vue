<script setup lang="ts">
import { Menu } from '@ark-ui/vue/menu'
import { FileIcon, FolderIcon } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import styles from 'styles/menu.module.css'

const files = [
  { id: 'src', name: 'src', type: 'folder' },
  { id: 'readme', name: 'README.md', type: 'file' },
  { id: 'package', name: 'package.json', type: 'file' },
]

const activeId = ref<string | null>(null)
const activeFile = computed(() => files.find((file) => file.id === activeId.value))
</script>

<template>
  <Menu.Root @trigger-value-change="(e) => (activeId = e.value)">
    <div :class="styles.FileGrid">
      <Menu.ContextTrigger v-for="file in files" :key="file.id" :value="file.id" :class="styles.FileItem">
        <FolderIcon v-if="file.type === 'folder'" />
        <FileIcon v-else />
        {{ file.name }}
      </Menu.ContextTrigger>
    </div>
    <Teleport to="body">
      <Menu.Positioner :class="styles.Positioner">
        <Menu.Content :class="styles.Content">
          <Menu.List :class="styles.List">
            <Menu.ItemGroup>
              <Menu.ItemGroupLabel :class="styles.ItemGroupLabel">{{ activeFile?.name }}</Menu.ItemGroupLabel>
              <Menu.Item :class="styles.Item" value="open">Open</Menu.Item>
              <Menu.Item :class="styles.Item" value="rename">Rename</Menu.Item>
              <Menu.Item :class="styles.Item" value="delete">Delete</Menu.Item>
            </Menu.ItemGroup>
          </Menu.List>
        </Menu.Content>
      </Menu.Positioner>
    </Teleport>
  </Menu.Root>
</template>
