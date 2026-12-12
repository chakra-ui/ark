<script setup lang="ts">
import { Popover } from '@ark-ui/vue/popover'
import { XIcon } from 'lucide-vue-next'
import { Teleport } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/popover.module.css'
</script>

<template>
  <Popover.Root :dismissable="false">
    <Popover.Trigger :class="button.Root">Click Me</Popover.Trigger>
    <Teleport to="body">
      <Popover.Positioner :class="styles.Positioner">
        <Popover.Content :class="styles.Content">
          <Popover.CloseTrigger :class="styles.CloseTrigger">
            <XIcon />
          </Popover.CloseTrigger>
          <Popover.Title :class="styles.Title">Quick Actions</Popover.Title>
          <Popover.Description :class="styles.Description">
            Escape and outside clicks are ignored. Use the close button to dismiss.
          </Popover.Description>
        </Popover.Content>
      </Popover.Positioner>
    </Teleport>
  </Popover.Root>
</template>
