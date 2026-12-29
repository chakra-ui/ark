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
  formatCurrency?: Intl.NumberFormatOptions['currency'] | undefined
  /**
   * How to display the currency.
   */
  formatCurrencyDisplay?: 'symbol' | 'narrowSymbol' | 'code' | 'name' | undefined
  /**
   * Whether to show negative currency values in parentheses.
   */
  formatCurrencySign?: Intl.NumberFormatOptions['currencySign'] | undefined
  /**
   * The unit to format. Required when `formatStyle` is `unit`.
   */
  formatUnit?: Intl.NumberFormatOptions['unit'] | undefined
  /**
   * How to display the unit.
   */
  formatUnitDisplay?: Intl.NumberFormatOptions['unitDisplay'] | undefined
  /**
   * The notation to format the number in.
   */
  formatNotation?: Intl.NumberFormatOptions['notation'] | undefined
  /**
   * How to display the `compact` notation.
   */
  formatCompactDisplay?: Intl.NumberFormatOptions['compactDisplay'] | undefined
  /**
   * When to display the sign.
   */
  formatSignDisplay?: 'auto' | 'never' | 'always' | 'exceptZero' | 'negative' | undefined
  /**
   * Whether to use grouping separators.
   */
  formatUseGrouping?: Intl.NumberFormatOptions['useGrouping'] | undefined
  /**
   * The minimum number of integer digits.
   */
  formatMinimumIntegerDigits?: Intl.NumberFormatOptions['minimumIntegerDigits'] | undefined
  /**
   * The minimum number of fraction digits.
   */
  formatMinimumFractionDigits?: Intl.NumberFormatOptions['minimumFractionDigits'] | undefined
  /**
   * The maximum number of fraction digits.
   */
  formatMaximumFractionDigits?: Intl.NumberFormatOptions['maximumFractionDigits'] | undefined
  /**
   * The minimum number of significant digits.
   */
  formatMinimumSignificantDigits?: Intl.NumberFormatOptions['minimumSignificantDigits'] | undefined
  /**
   * The maximum number of significant digits.
   */
  formatMaximumSignificantDigits?: Intl.NumberFormatOptions['maximumSignificantDigits'] | undefined
  /**
   * The increment to round to.
   */
  formatRoundingIncrement?: Intl.NumberFormatOptions['roundingIncrement'] | undefined
  /**
   * How to round the number.
   */
  formatRoundingMode?: Intl.NumberFormatOptions['roundingMode'] | undefined
  /**
   * Which digits win when both fraction and significant digits are set.
   */
  formatRoundingPriority?: Intl.NumberFormatOptions['roundingPriority'] | undefined
  /**
   * Whether to show trailing zeros on whole numbers.
   */
  formatTrailingZeroDisplay?: Intl.NumberFormatOptions['trailingZeroDisplay'] | undefined
  /**
   * The numbering system to use.
   */
  formatNumberingSystem?: Intl.NumberFormatOptions['numberingSystem'] | undefined
  /**
   * The locale matching algorithm to use. For information about this option, see [Intl page](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl#Locale_negotiation).
   */
  formatLocaleMatcher?: Intl.NumberFormatOptions['localeMatcher'] | undefined
}
</script>

<script setup lang="ts">
import { formatNumber } from '@zag-js/utils/i18n'
import { computed } from 'vue'
import { DEFAULT_LOCALE, useLocaleContext } from '../../providers/index.ts'
import { toFormatOptions } from './format-options.ts'

const props = defineProps<FormatNumberProps>()
const locale = useLocaleContext(DEFAULT_LOCALE)
const text = computed(() => {
  const { value, ...options } = props
  return formatNumber(value, locale.value.locale, toFormatOptions<Intl.NumberFormatOptions>(options))
})
</script>

<template>
  {{ text }}
</template>
