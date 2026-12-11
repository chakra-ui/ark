<script lang="ts">
import type { FormatTimeOptions } from '@zag-js/utils/i18n'

export interface FormatTimeProps extends FormatTimeOptions {
  /**
   * The time to format
   */
  value: string | Date
}
</script>

<script setup lang="ts">
import { formatTime } from '@zag-js/utils/i18n'
import { computed } from 'vue'
import { DEFAULT_LOCALE, useLocaleContext } from '../../providers/index.ts'

const props = defineProps<FormatTimeProps>()
const locale = useLocaleContext(DEFAULT_LOCALE)
const text = computed(() => {
  const { value, ...intlProps } = props
  return formatTime(value, locale.value.locale, intlProps)
})
</script>

<template>
  {{ text }}
</template>
