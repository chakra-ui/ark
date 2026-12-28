<script setup lang="ts">
import { Drawer } from '@ark-ui/vue/drawer'

defineOptions({ inheritAttrs: false })
</script>

<template>
  <Drawer.Root default-open :modal="false" v-bind="$attrs">
    <Drawer.Positioner>
      <Drawer.Content>
        <Drawer.Title>Drawer Title</Drawer.Title>
      </Drawer.Content>
    </Drawer.Positioner>
  </Drawer.Root>
  <button>Outside</button>
</template>
