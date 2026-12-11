<script lang="ts">
import type { RootState } from '@zag-js/field'
import type { TextareaHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface FieldTextareaState extends RootState {}
export interface FieldTextareaBaseProps extends PolymorphicProps {
  /**
   * Whether the textarea should autoresize
   * @default false
   */
  autoresize?: boolean
}
export interface FieldTextareaProps
  extends
    FieldTextareaBaseProps,
    /**
     * @vue-ignore
     */
    Omit<TextareaHTMLAttributes, 'value'> {
  modelValue?: TextareaHTMLAttributes['value']
}
</script>

<script setup lang="ts">
import { autoresizeTextarea } from '@zag-js/dom-query/auto-resize'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { type PolymorphicSlots, ark } from '../factory.ts'
import { useFieldContext } from './use-field-context.ts'
import { unrefElement } from '../../utils/unref-element.ts'

const props = defineProps<FieldTextareaProps>()
defineSlots<PolymorphicSlots<FieldTextareaState>>()
const field = useFieldContext()
const emit = defineEmits(['update:modelValue'])

const textareaRef = ref<HTMLTextAreaElement>()

onMounted(() => {
  const node = unrefElement(textareaRef)
  if (!node || !props.autoresize) return
  const cleanup = autoresizeTextarea(node)
  onBeforeUnmount(() => cleanup?.())
})

useForwardExpose()
</script>

<template>
  <ark.textarea
    ref="textareaRef"
    v-bind="{ ...field?.getTextareaProps(), ...(modelValue !== undefined ? { value: modelValue } : {}) }"
    @input="(event) => emit('update:modelValue', (event.target as HTMLTextAreaElement).value)"
    :style="props.autoresize ? { resize: 'none', overflow: 'hidden' } : undefined"
    :state="field?.getRootState()"
    :as-child="asChild"
  >
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.textarea>
</template>
