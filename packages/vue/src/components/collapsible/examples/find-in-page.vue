<script setup lang="ts">
import { Collapsible } from '@ark-ui/vue/collapsible'
import { ChevronRightIcon } from 'lucide-vue-next'
import styles from 'styles/collapsible.module.css'
</script>

<template>
  <Collapsible.Root :class="styles.Root" hidden-until-found>
    <Collapsible.Trigger :class="styles.Trigger">
      Release notes
      <Collapsible.Indicator :class="styles.Indicator">
        <ChevronRightIcon />
      </Collapsible.Indicator>
    </Collapsible.Trigger>
    <Collapsible.Content :class="styles.Content">
      <div :class="styles.Body">
        This release adds keyboard shortcuts, faster search and a new dark theme. Press Ctrl+F or Cmd+F and search for
        "keyboard" to reveal this text.
      </div>
    </Collapsible.Content>
  </Collapsible.Root>
</template>
