<script setup lang="ts">
import { Dialog } from '@ark-ui/vue/dialog'
import { Popover, type PopoverOpenChangeDetails } from '@ark-ui/vue/popover'

defineProps<{ dialogOpen: boolean }>()
const emit = defineEmits<{ openChange: [details: PopoverOpenChangeDetails] }>()
</script>

<template>
  <Dialog.Root :open="dialogOpen">
    <Dialog.Positioner>
      <Dialog.Content>
        <Popover.Root @open-change="emit('openChange', $event)">
          <Popover.Trigger>click me</Popover.Trigger>
          <Popover.Positioner>
            <Popover.Content>popover content</Popover.Content>
          </Popover.Positioner>
        </Popover.Root>
      </Dialog.Content>
    </Dialog.Positioner>
  </Dialog.Root>
</template>
