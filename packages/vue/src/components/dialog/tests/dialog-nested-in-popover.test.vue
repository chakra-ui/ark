<script setup lang="ts">
import type { Dialog } from '@ark-ui/vue/dialog'
import { Popover } from '@ark-ui/vue/popover'

defineProps<{ popoverOpen: boolean }>()
const emit = defineEmits<{ dialogOpenChange: [details: Dialog.OpenChangeDetails] }>()
</script>

<template>
  <Popover.Root :open="popoverOpen">
    <Popover.Trigger>Open popover</Popover.Trigger>
    <Popover.Positioner>
      <Popover.Content>
        <Dialog.Root default-open @open-change="emit('dialogOpenChange', $event)">
          <Teleport to="body">
            <Dialog.Positioner>
              <Dialog.Content>
                <Dialog.Title>Nested dialog</Dialog.Title>
              </Dialog.Content>
            </Dialog.Positioner>
          </Teleport>
        </Dialog.Root>
      </Popover.Content>
    </Popover.Positioner>
  </Popover.Root>
</template>
