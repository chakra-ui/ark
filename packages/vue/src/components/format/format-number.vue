<script lang="ts">
export interface FormatNumberProps {
  /**
   * The byte size to format
   */
  value: number
  compactDisplay?: 'short' | 'long' | undefined
  notation?: 'standard' | 'scientific' | 'engineering' | 'compact' | undefined
  signDisplay?: 'auto' | 'never' | 'always' | 'exceptZero' | undefined
  unit?: string | undefined
  unitDisplay?: 'short' | 'long' | 'narrow' | undefined
  currencyDisplay?: 'symbol' | 'narrowSymbol' | 'code' | 'name' | undefined
  currencySign?: 'standard' | 'accounting' | undefined
}
</script>

<script setup lang="ts">
import { formatNumber } from '@zag-js/utils/i18n'
import { computed } from 'vue'
import { DEFAULT_LOCALE, useLocaleContext } from '../../providers/index.ts'

const props = defineProps<FormatNumberProps>()
const locale = useLocaleContext(DEFAULT_LOCALE)
const text = computed(() => {
  const { value, ...intlProps } = props
  return formatNumber(value, locale.value.locale, intlProps)
})
</script>

<template>
  {{ text }}
</template>
