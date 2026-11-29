<script setup lang="ts">
import { Swap } from '@ark-ui/vue/swap'
import { ref } from 'vue'

defineProps<{ lazyMount?: boolean; unmountOnExit?: boolean }>()

const swapped = ref(false)
</script>

<template>
  <button type="button" aria-label="Toggle" @click="swapped = !swapped">
    <Swap.Root :swap="swapped" :lazy-mount="lazyMount" :unmount-on-exit="unmountOnExit" data-testid="root">
      <Swap.Indicator type="on">On</Swap.Indicator>
      <Swap.Indicator type="off">Off</Swap.Indicator>
    </Swap.Root>
  </button>
</template>
