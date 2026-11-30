<script setup lang="ts">
import { Toggle, type ToggleRootEmits, type ToggleRootProps } from '@ark-ui/vue/toggle'
import { useForwardPropsEmits } from '@ark-ui/vue'

const props = defineProps<ToggleRootProps>()
const emits = defineEmits<ToggleRootEmits>()
const localProps = useForwardPropsEmits(props, emits)
</script>

<template>
  <Toggle.Root aria-label="Bold" v-bind="localProps">
    <Toggle.Indicator>
      <template #fallback>
        <span>Off</span>
      </template>
      <span>On</span>
    </Toggle.Indicator>
  </Toggle.Root>
</template>
