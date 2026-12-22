<script setup lang="ts">
import { TreeView } from '@ark-ui/vue/tree-view'
import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon } from 'lucide-vue-next'
import styles from 'styles/tree-view.module.css'

interface Asset {
  id: string
  name: string
  size?: number
  children?: Asset[]
}

defineProps<{ node: Asset; indexPath: number[] }>()

const formatSize = (bytes: number) =>
  bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`
</script>

<template>
  <TreeView.NodeProvider :node="node" :index-path="indexPath">
    <TreeView.NodeContext v-slot="nodeState">
      <TreeView.NodeGroup v-if="nodeState.isBranch" :class="styles.NodeGroup">
        <TreeView.Node :class="styles.Node">
          <TreeView.Cell :class="styles.Cell">
            <TreeView.NodeExpandTrigger :class="styles.NodeExpandTrigger">
              <TreeView.NodeIndicator type="expanded" :class="styles.NodeIndicator">
                <ChevronRightIcon />
              </TreeView.NodeIndicator>
            </TreeView.NodeExpandTrigger>
            <TreeView.NodeText :class="styles.NodeText">
              <FolderOpenIcon v-if="nodeState.expanded" />
              <FolderIcon v-else />
              {{ node.name }}
            </TreeView.NodeText>
          </TreeView.Cell>
        </TreeView.Node>
        <TreeView.NodeGroupContent :class="styles.NodeGroupContent">
          <TreeView.IndentGuide :class="styles.IndentGuide" />
          <AssetTreeNode
            v-for="(child, index) in node.children"
            :key="child.id"
            :node="child"
            :index-path="[...indexPath, index]"
          />
        </TreeView.NodeGroupContent>
      </TreeView.NodeGroup>
      <TreeView.Node v-else :class="styles.Node">
        <TreeView.Cell :class="styles.Cell">
          <TreeView.NodeText :class="styles.NodeText">
            <FileIcon />
            {{ node.name }}
          </TreeView.NodeText>
          <span :class="styles.NodeMeta">{{ formatSize(node.size ?? 0) }}</span>
        </TreeView.Cell>
      </TreeView.Node>
    </TreeView.NodeContext>
  </TreeView.NodeProvider>
</template>
