<script setup lang="ts">
import { Toast, Toaster, createToaster } from '@ark-ui/vue/toast'
import { X } from 'lucide-vue-next'
import button from 'styles/button.module.css'
import styles from 'styles/toast.module.css'

const toaster = createToaster({
  placement: 'bottom-end',
  gap: 24,
})

const deploys = [
  { branch: 'main', commit: 'a1b2c3d', message: 'Fix checkout total', author: 'Ana Lima' },
  { branch: 'feat/search', commit: '9f8e7d6', message: 'Add search filters', author: 'Jon Park' },
]

let deployCount = 0

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')

const deploy = () => {
  const meta = deploys[deployCount++ % deploys.length]
  toaster.create({
    title: 'Deployed to production',
    meta,
    action: { label: 'View logs', onClick: () => {} },
  })
}
</script>

<template>
  <div>
    <button type="button" :class="button.Root" @click="deploy">Deploy</button>
    <Teleport to="body">
      <Toaster :toaster="toaster" v-slot="toast">
        <Toast.Root :class="styles.Root">
          <Toast.Title :class="styles.Title">{{ toast.title }}</Toast.Title>
          <div v-if="toast.meta" :class="styles.Deploy">
            <span :class="styles.Avatar" aria-hidden="true">{{ initials(toast.meta.author) }}</span>
            <div>
              <p :class="styles.DeployCommit">
                <code>{{ toast.meta.commit }}</code>
                {{ toast.meta.message }}
              </p>
              <p :class="styles.DeployInfo">{{ toast.meta.branch }} · {{ toast.meta.author }}</p>
            </div>
          </div>
          <Toast.ActionTrigger v-if="toast.action" :class="styles.ActionTrigger">
            {{ toast.action?.label }}
          </Toast.ActionTrigger>
          <Toast.CloseTrigger :class="styles.CloseTrigger">
            <X />
          </Toast.CloseTrigger>
        </Toast.Root>
      </Toaster>
    </Teleport>
  </div>
</template>
