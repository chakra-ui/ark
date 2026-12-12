<script lang="ts">
import type { BooleanDefaults } from '../../types.ts'
import type { RootEmits, RootProps } from './editable.types.ts'

export interface EditableRootBaseProps extends RootProps {}
export interface EditableRootProps extends EditableRootBaseProps {}
export interface EditableRootEmits extends RootEmits {}
</script>

<script setup lang="ts">
import { useEditable } from './use-editable.ts'
import { EditableProvider } from './use-editable-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = withDefaults(defineProps<EditableRootProps>(), {
  disabled: undefined,
} satisfies BooleanDefaults<RootProps>)

const emits = defineEmits<EditableRootEmits>()

const editable = useEditable(props, emits)
EditableProvider(editable)

useForwardExpose()
</script>

<template>
  <slot />
</template>
