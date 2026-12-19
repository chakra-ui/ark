<script setup lang="ts">
import { useTimeout } from '@ark-ui/vue/timers'
import { ref } from 'vue'
import button from 'styles/button.module.css'

const copied = ref(false)
const timeout = useTimeout()

const copy = () => {
  copied.value = true
  timeout.start(1500, () => {
    copied.value = false
  })
}
</script>

<template>
  <button type="button" :class="button.Root" @click="copy">
    {{ copied ? 'Copied' : 'Copy link' }}
  </button>
</template>
