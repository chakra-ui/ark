<script setup lang="ts">
import { createLocalStorage } from '../index.ts'
import ThemeReader from './theme-reader.vue'

const storage = createLocalStorage({ key: 'theme-shared', defaultValue: 'light' })
const sameKey = createLocalStorage({ key: 'theme-shared', defaultValue: 'light' })
</script>

<template>
  <ThemeReader :storage="storage" label="one" />
  <ThemeReader :storage="sameKey" label="two" />
</template>
