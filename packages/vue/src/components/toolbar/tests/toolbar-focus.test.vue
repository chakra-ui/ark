<script setup lang="ts">
import { Toolbar, useToolbar } from '@ark-ui/vue/toolbar'

const toolbar = useToolbar()
</script>

<template>
  <button type="button" @click="toolbar.focus('size')">Jump to font size</button>
  <Toolbar.RootProvider :value="toolbar" aria-label="Formatting">
    <Toolbar.Item value="bold">Bold</Toolbar.Item>
    <Toolbar.Input value="size" aria-label="Font size" />
  </Toolbar.RootProvider>
</template>
