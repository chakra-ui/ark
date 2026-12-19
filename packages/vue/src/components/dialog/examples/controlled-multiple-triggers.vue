<script setup lang="ts">
import { Dialog } from '@ark-ui/vue/dialog'
import { XIcon } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'

const users = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com' },
  { id: '3', name: 'Carol Davis', email: 'carol@example.com' },
]

const open = ref(false)
const triggerValue = ref<string | null>(null)
const activeUser = computed(() => users.find((user) => user.id === triggerValue.value))

const openCarol = () => {
  triggerValue.value = '3'
  open.value = true
}
</script>

<template>
  <Dialog.Root v-model:open="open" v-model:trigger-value="triggerValue">
    <div :class="button.Group">
      <Dialog.Trigger v-for="user in users" :key="user.id" :value="user.id" :class="button.Root">
        Edit {{ user.name }}
      </Dialog.Trigger>
    </div>
    <button type="button" :class="button.Root" @click="openCarol">Open Carol from code</button>
    <Teleport to="body">
      <Dialog.Backdrop :class="styles.Backdrop" />
      <Dialog.Positioner :class="styles.Positioner">
        <Dialog.Content :class="styles.Content">
          <Dialog.Title :class="styles.Title">{{ activeUser?.name }}</Dialog.Title>
          <Dialog.Description :class="styles.Description">{{ activeUser?.email }}</Dialog.Description>
          <Dialog.CloseTrigger :class="styles.CloseTrigger">
            <XIcon />
          </Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog.Positioner>
    </Teleport>
  </Dialog.Root>
</template>
