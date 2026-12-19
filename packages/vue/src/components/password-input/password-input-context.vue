<script lang="ts">
import type { SlotsType, UnwrapRef } from 'vue'
import type { UsePasswordInputContext } from './use-password-input-context.ts'

export interface PasswordInputContextProps extends SlotsType<{
  default: UnwrapRef<UsePasswordInputContext>
}> {}
</script>

<script setup lang="ts">
import { usePasswordInputContext } from './use-password-input-context.ts'

const passwordInput = usePasswordInputContext()

defineSlots<{
  default(passwordInput: UnwrapRef<UsePasswordInputContext>): unknown
}>()
</script>

<template>
  <slot v-bind="passwordInput"></slot>
</template>
