<script lang="ts">
export interface FormatNumberProps {
  /**
   * The number to format
   */
  value: number
  /**
   * The formatting style, such as `currency`, `percent` or `unit`.
   */
  formatStyle?: 'decimal' | 'percent' | 'currency' | 'unit' | undefined
  /**
   * The ISO 4217 currency code. Required when `formatStyle` is `currency`.
   */
  currency?: Intl.NumberFormatOptions['currency'] | undefined
  /**
   * How to display the currency.
   */
  currencyDisplay?: 'symbol' | 'narrowSymbol' | 'code' | 'name' | undefined
  /**
   * Whether to show negative currency values in parentheses.
   */
  currencySign?: Intl.NumberFormatOptions['currencySign'] | undefined
  /**
   * The unit to format. Required when `formatStyle` is `unit`.
   */
  unit?: Intl.NumberFormatOptions['unit'] | undefined
  /**
   * How to display the unit.
   */
  unitDisplay?: Intl.NumberFormatOptions['unitDisplay'] | undefined
  /**
   * The notation to format the number in.
   */
  notation?: Intl.NumberFormatOptions['notation'] | undefined
  /**
   * How to display the `compact` notation.
   */
  compactDisplay?: Intl.NumberFormatOptions['compactDisplay'] | undefined
  /**
   * When to display the sign.
   */
  signDisplay?: 'auto' | 'never' | 'always' | 'exceptZero' | 'negative' | undefined
  /**
   * Whether to use grouping separators.
   */
  useGrouping?: boolean | 'min2' | 'auto' | 'always' | undefined
  /**
   * The minimum number of integer digits.
   */
  minimumIntegerDigits?: Intl.NumberFormatOptions['minimumIntegerDigits'] | undefined
  /**
   * The minimum number of fraction digits.
   */
  minimumFractionDigits?: Intl.NumberFormatOptions['minimumFractionDigits'] | undefined
  /**
   * The maximum number of fraction digits.
   */
  maximumFractionDigits?: Intl.NumberFormatOptions['maximumFractionDigits'] | undefined
  /**
   * The minimum number of significant digits.
   */
  minimumSignificantDigits?: Intl.NumberFormatOptions['minimumSignificantDigits'] | undefined
  /**
   * The maximum number of significant digits.
   */
  maximumSignificantDigits?: Intl.NumberFormatOptions['maximumSignificantDigits'] | undefined
  /**
   * The increment to round to.
   */
  roundingIncrement?: Intl.NumberFormatOptions['roundingIncrement'] | undefined
  /**
   * How to round the number.
   */
  roundingMode?: Intl.NumberFormatOptions['roundingMode'] | undefined
  /**
   * Which digits win when both fraction and significant digits are set.
   */
  roundingPriority?: Intl.NumberFormatOptions['roundingPriority'] | undefined
  /**
   * Whether to show trailing zeros on whole numbers.
   */
  trailingZeroDisplay?: Intl.NumberFormatOptions['trailingZeroDisplay'] | undefined
  /**
   * The numbering system to use.
   */
  numberingSystem?: Intl.NumberFormatOptions['numberingSystem'] | undefined
  /**
   * The locale matching algorithm to use. For information about this option, see [Intl page](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl#Locale_negotiation).
   */
  localeMatcher?: Intl.NumberFormatOptions['localeMatcher'] | undefined
}
</script>

<script setup lang="ts">
import { formatNumber } from '@zag-js/utils/i18n'
import { computed } from 'vue'
import { DEFAULT_LOCALE, useLocaleContext } from '../../providers/index.ts'

const props = withDefaults(defineProps<FormatNumberProps>(), { useGrouping: undefined })
const locale = useLocaleContext(DEFAULT_LOCALE)
const text = computed(() => {
  const { value, formatStyle, ...options } = props
  return formatNumber(value, locale.value.locale, { ...options, style: formatStyle })
})
</script>

<template>
  {{ text }}
</template>
