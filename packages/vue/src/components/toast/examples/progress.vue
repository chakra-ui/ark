<script setup lang="ts">
import { Toast, Toaster, createToaster } from '@ark-ui/vue/toast'
import { LinkIcon, X } from 'lucide-vue-next'
import button from 'styles/button.module.css'
import styles from 'styles/toast.module.css'

const toaster = createToaster({
  placement: 'bottom-end',
  overlap: true,
  gap: 16,
})

const copyInviteLink = () =>
  toaster.create({
    title: 'Invite link copied',
    description: 'Anyone with the link can join the workspace.',
    duration: 6000,
  })
</script>

<template>
  <div>
    <button type="button" :class="button.Root" @click="copyInviteLink">
      <LinkIcon />
      Copy invite link
    </button>

    <Teleport to="body">
      <Toaster :toaster="toaster" v-slot="toast">
        <Toast.Root :class="styles.Root">
          <Toast.Title :class="styles.Title">{{ toast.title }}</Toast.Title>
          <Toast.Description :class="styles.Description">{{ toast.description }}</Toast.Description>
          <Toast.CloseTrigger :class="styles.CloseTrigger">
            <X />
          </Toast.CloseTrigger>
          <div :class="styles.Progress">
            <div :class="styles.ProgressBar" />
          </div>
        </Toast.Root>
      </Toaster>
    </Teleport>
  </div>
</template>
