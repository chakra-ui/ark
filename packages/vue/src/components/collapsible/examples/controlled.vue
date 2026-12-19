<script setup lang="ts">
import { Collapsible } from '@ark-ui/vue/collapsible'
import { ChevronRightIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/collapsible.module.css'

const open = ref(false)
</script>

<template>
  <div class="stack">
    <button type="button" :class="button.Root" @click="open = !open">
      {{ open ? 'Hide details' : 'Show details' }}
    </button>
    <Collapsible.Root :class="styles.Root" v-model:open="open">
      <Collapsible.Trigger :class="styles.Trigger">
        What is Ark UI?
        <Collapsible.Indicator :class="styles.Indicator">
          <ChevronRightIcon />
        </Collapsible.Indicator>
      </Collapsible.Trigger>
      <Collapsible.Content :class="styles.Content">
        <div :class="styles.Body">
          Ark UI is a headless component library for building accessible, high-quality UI components for React, Solid,
          Vue, and Svelte.
        </div>
      </Collapsible.Content>
    </Collapsible.Root>
  </div>
</template>
