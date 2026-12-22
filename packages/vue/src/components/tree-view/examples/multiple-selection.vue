<script setup lang="ts">
import { TreeView, createTreeCollection } from '@ark-ui/vue/tree-view'
import { computed, ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/tree-view.module.css'
import AssetTreeNode from './asset-tree-node.vue'

interface Asset {
  id: string
  name: string
  size?: number
  children?: Asset[]
}

const collection = createTreeCollection<Asset>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: 'ROOT',
    name: '',
    children: [
      {
        id: 'brand',
        name: 'brand',
        children: [
          { id: 'brand/logo.svg', name: 'logo.svg', size: 12_400 },
          { id: 'brand/logo-dark.svg', name: 'logo-dark.svg', size: 12_600 },
          { id: 'brand/wordmark.png', name: 'wordmark.png', size: 84_000 },
        ],
      },
      {
        id: 'icons',
        name: 'icons',
        children: [
          { id: 'icons/arrow.svg', name: 'arrow.svg', size: 1_800 },
          { id: 'icons/check.svg', name: 'check.svg', size: 1_200 },
          { id: 'icons/close.svg', name: 'close.svg', size: 1_300 },
        ],
      },
      {
        id: 'illustrations',
        name: 'illustrations',
        children: [
          { id: 'illustrations/onboarding.png', name: 'onboarding.png', size: 1_240_000 },
          { id: 'illustrations/empty-state.png', name: 'empty-state.png', size: 640_000 },
        ],
      },
      { id: 'press-kit.zip', name: 'press-kit.zip', size: 18_400_000 },
    ],
  },
})

const formatSize = (bytes: number) =>
  bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`

const selected = ref<string[]>([])

const files = computed(() =>
  selected.value.flatMap((value) => {
    const node = collection.findNode(value)
    return node && !node.children ? [node] : []
  }),
)
const totalSize = computed(() => files.value.reduce((sum, file) => sum + (file.size ?? 0), 0))
</script>

<template>
  <TreeView.Root
    v-model:selected-value="selected"
    :class="styles.Root"
    :collection="collection"
    selection-mode="multiple"
    :default-expanded-value="['brand', 'icons']"
  >
    <TreeView.Label :class="styles.Label">Brand assets</TreeView.Label>
    <TreeView.Tree :class="styles.Tree">
      <AssetTreeNode
        v-for="(node, index) in collection.rootNode.children"
        :key="node.id"
        :node="node"
        :index-path="[index]"
      />
    </TreeView.Tree>
    <div :class="styles.SelectionBar" :data-empty="files.length === 0 || undefined">
      <span v-if="files.length === 0">Shift or ⌘-click to pick files</span>
      <span v-else>{{ files.length }} {{ files.length === 1 ? 'file' : 'files' }} · {{ formatSize(totalSize) }}</span>
      <button :class="button.Root" :disabled="files.length === 0" @click="selected = []">Clear</button>
    </div>
  </TreeView.Root>
</template>
