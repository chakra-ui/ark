<script setup lang="ts">
import { computed } from 'vue'
import { Dialog, type DialogOpenChangeDetails } from '@ark-ui/vue/dialog'
import { Popover, usePopover } from '@ark-ui/vue/popover'

const props = defineProps<{ popoverOpen: boolean }>()
const emit = defineEmits<{ dialogOpenChange: [details: DialogOpenChangeDetails] }>()
const popover = usePopover(computed(() => ({ open: props.popoverOpen })))
</script>

<template>
  <Popover.RootProvider :value="popover">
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
  </Popover.RootProvider>
</template>
