<script lang="ts">
export interface FormatRelativeTimeProps {
  /**
   * The date to format
   */
  value: Date
  /**
   * The length of the internationalized message.
   */
  formatStyle?: Intl.RelativeTimeFormatOptions['style'] | undefined
  /**
   * The format of output message.
   */
  formatNumeric?: Intl.RelativeTimeFormatOptions['numeric'] | undefined
  /**
   * The locale matching algorithm to use. For information about this option, see [Intl page](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl#Locale_negotiation).
   */
  formatLocaleMatcher?: Intl.RelativeTimeFormatOptions['localeMatcher'] | undefined
}
</script>

<script setup lang="ts">
import { formatRelativeTime } from '@zag-js/utils/i18n'
import { computed } from 'vue'
import { DEFAULT_LOCALE, useLocaleContext } from '../../providers/index.ts'
import { toFormatOptions } from './format-options.ts'

const props = defineProps<FormatRelativeTimeProps>()
const locale = useLocaleContext(DEFAULT_LOCALE)
const text = computed(() => {
  const { value, ...options } = props
  return formatRelativeTime(value, locale.value.locale, toFormatOptions<Intl.RelativeTimeFormatOptions>(options))
})
</script>

<template>
  {{ text }}
</template>
