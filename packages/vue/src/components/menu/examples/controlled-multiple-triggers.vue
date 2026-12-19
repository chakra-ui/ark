<script setup lang="ts">
import { Menu } from '@ark-ui/vue/menu'
import { EllipsisVerticalIcon } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/menu.module.css'

const messages = [
  { id: '1', sender: 'Alice Johnson', preview: 'Can you review the latest PR?' },
  { id: '2', sender: 'Bob Smith', preview: 'Meeting notes are attached.' },
  { id: '3', sender: 'Carol Davis', preview: 'The deploy finished successfully!' },
]

const open = ref(false)
const triggerValue = ref<string | null>(null)
const activeMessage = computed(() => messages.find((message) => message.id === triggerValue.value))

const openBob = () => {
  triggerValue.value = '2'
  open.value = true
}
</script>

<template>
  <Menu.Root v-model:open="open" v-model:trigger-value="triggerValue" :positioning="{ placement: 'right-start' }">
    <div :class="styles.MessageList">
      <div v-for="message in messages" :key="message.id" :class="styles.MessageItem">
        <div :class="styles.MessageContent">
          <div :class="styles.MessageSender">{{ message.sender }}</div>
          <div :class="styles.MessagePreview">{{ message.preview }}</div>
        </div>
        <Menu.Trigger :value="message.id" :class="styles.MessageAction" :aria-label="`Actions for ${message.sender}`">
          <EllipsisVerticalIcon />
        </Menu.Trigger>
      </div>
    </div>
    <button type="button" :class="button.Root" @click="openBob">Open Bob's actions</button>
    <Teleport to="body">
      <Menu.Positioner :class="styles.Positioner">
        <Menu.Content :class="styles.Content">
          <Menu.List :class="styles.List">
            <Menu.ItemGroup>
              <Menu.ItemGroupLabel :class="styles.ItemGroupLabel">{{ activeMessage?.sender }}</Menu.ItemGroupLabel>
              <Menu.Item :class="styles.Item" value="reply">Reply</Menu.Item>
              <Menu.Item :class="styles.Item" value="archive">Archive</Menu.Item>
              <Menu.Item :class="styles.Item" value="delete">Delete</Menu.Item>
            </Menu.ItemGroup>
          </Menu.List>
        </Menu.Content>
      </Menu.Positioner>
    </Teleport>
  </Menu.Root>
</template>
