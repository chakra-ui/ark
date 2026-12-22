<script setup lang="ts">
import { createLocalStorage, useStorage } from '@ark-ui/vue/storage'
import button from 'styles/button.module.css'
import styles from 'styles/storage.module.css'

const announcement = createLocalStorage({ key: 'ark-demo:shortcuts-banner-dismissed', defaultValue: false })

const { value: dismissed, set, remove } = useStorage({ storage: announcement })
</script>

<template>
  <button v-if="dismissed" :class="button.Root" @click="remove()">Show the announcement again</button>
  <div v-else :class="styles.Banner">
    <p>
      <strong>New:</strong>
      press ⌘K to search from anywhere.
    </p>
    <button :class="button.Root" @click="set(true)">Dismiss</button>
  </div>
</template>
