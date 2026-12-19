<script setup lang="ts">
import { Dialog } from '@ark-ui/vue/dialog'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'

const revokeKey = (fail: boolean) =>
  new Promise<void>((resolve, reject) => {
    setTimeout(() => (fail ? reject(new Error('Network error')) : resolve()), 1000)
  })

const open = ref(false)
const pending = ref(false)
const error = ref<string | null>(null)
const revoked = ref(false)
const failRequest = ref(false)

const handleOpenChange = (details: { open: boolean }) => {
  if (pending.value) return
  open.value = details.open
  error.value = null
}

const handleRevoke = async () => {
  pending.value = true
  error.value = null
  try {
    await revokeKey(failRequest.value)
    revoked.value = true
    open.value = false
  } catch {
    error.value = "Couldn't revoke the key. Check your connection and try again."
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <div class="stack">
    <output>sk-live-…4f2a: {{ revoked ? 'revoked' : 'active' }}</output>
    <label class="hstack">
      <input v-model="failRequest" type="checkbox" />
      Simulate a network error
    </label>
    <Dialog.Root role="alertdialog" :open="open" @open-change="handleOpenChange">
      <Dialog.Trigger :class="button.Root" :disabled="revoked">Revoke API key</Dialog.Trigger>
      <Teleport to="body">
        <Dialog.Backdrop :class="styles.Backdrop" />
        <Dialog.Positioner :class="styles.Positioner">
          <Dialog.Content :class="styles.Content" :aria-busy="pending">
            <Dialog.Title :class="styles.Title">Revoke this API key?</Dialog.Title>
            <Dialog.Description :class="styles.Description">
              Apps using sk-live-…4f2a will stop working right away.
            </Dialog.Description>
            <p v-if="error" role="alert" :class="styles.Description">{{ error }}</p>
            <div :class="styles.Actions">
              <Dialog.CloseTrigger :class="button.Root" :disabled="pending">Cancel</Dialog.CloseTrigger>
              <button type="button" :class="button.Root" data-variant="solid" :disabled="pending" @click="handleRevoke">
                {{ pending ? 'Revoking…' : 'Revoke key' }}
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Positioner>
      </Teleport>
    </Dialog.Root>
  </div>
</template>
