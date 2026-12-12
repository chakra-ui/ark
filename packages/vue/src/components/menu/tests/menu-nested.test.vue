<script setup lang="ts">
import { Dialog } from '@ark-ui/vue/dialog'
import type { Menu } from '@ark-ui/vue/menu'

defineProps<{ dialogOpen: boolean }>()
const emit = defineEmits<{ openChange: [details: Menu.OpenChangeDetails] }>()
</script>

<template>
  <Dialog.Root :open="dialogOpen">
    <Dialog.Positioner>
      <Dialog.Content>
        <Menu.Root @open-change="emit('openChange', $event)">
          <Menu.Trigger>click me</Menu.Trigger>
          <Menu.Positioner>
            <Menu.Content>
              <Menu.List>
                <Menu.Item value="edit">Edit</Menu.Item>
              </Menu.List>
            </Menu.Content>
          </Menu.Positioner>
        </Menu.Root>
      </Dialog.Content>
    </Dialog.Positioner>
  </Dialog.Root>
</template>
