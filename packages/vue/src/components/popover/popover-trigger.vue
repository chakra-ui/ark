<script lang="ts">
import type { BooleanDefaults } from '../../types.ts'
import type { TriggerProps, TriggerState } from '@zag-js/popover'
import type { ButtonHTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface PopoverTriggerState extends TriggerState {}
export interface PopoverTriggerBaseProps extends TriggerProps, PolymorphicProps {}
export interface PopoverTriggerProps
  extends
    PopoverTriggerBaseProps,
    /**
     * @vue-ignore
     */
    Omit<ButtonHTMLAttributes, 'disabled' | 'value'> {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { ark } from '../factory.ts'
import { usePresenceContext } from '../presence/index.ts'
import { usePopoverContext } from './use-popover-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = withDefaults(defineProps<PopoverTriggerProps>(), {
  disabled: undefined,
} satisfies BooleanDefaults<TriggerProps>)

defineSlots<PolymorphicSlots<PopoverTriggerState>>()
const popover = usePopoverContext()
const presence = usePresenceContext()

const triggerProps = computed(() => {
  const localProps = popover.value.getTriggerProps(props)
  return {
    ...localProps,
    'aria-controls': presence.value.unmounted ? undefined : localProps['aria-controls'],
  }
})

useForwardExpose()
</script>

<template>
  <ark.button v-bind="triggerProps" :as-child="asChild" :state="popover.getTriggerState(props)">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.button>
</template>
