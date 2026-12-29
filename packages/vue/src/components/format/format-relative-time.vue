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
  numeric?: Intl.RelativeTimeFormatOptions['numeric'] | undefined
  /**
   * The locale matching algorithm to use. For information about this option, see [Intl page](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl#Locale_negotiation).
   */
  localeMatcher?: Intl.RelativeTimeFormatOptions['localeMatcher'] | undefined
}
</script>

<script setup lang="ts">
import { formatRelativeTime } from '@zag-js/utils/i18n'
import { computed } from 'vue'
import { DEFAULT_LOCALE, useLocaleContext } from '../../providers/index.ts'

const props = defineProps<FormatRelativeTimeProps>()
const locale = useLocaleContext(DEFAULT_LOCALE)
const text = computed(() => {
  const { value, formatStyle, ...options } = props
  return formatRelativeTime(value, locale.value.locale, { ...options, style: formatStyle })
})
</script>

<template>
  {{ text }}
</template>
