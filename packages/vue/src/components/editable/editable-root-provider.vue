<script lang="ts">
import type { UnwrapRef } from 'vue'
import type { UseEditableReturn } from './use-editable.ts'

interface RootProviderProps {
  value: UnwrapRef<UseEditableReturn>
}

export interface EditableRootProviderBaseProps extends RootProviderProps {}
export interface EditableRootProviderProps extends EditableRootProviderBaseProps {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { EditableProvider } from './use-editable-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = defineProps<EditableRootProviderProps>()
const editable = computed(() => props.value)

EditableProvider(editable)

useForwardExpose()
</script>

<template>
  <slot />
</template>
