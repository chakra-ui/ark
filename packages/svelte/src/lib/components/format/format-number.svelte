<script module lang="ts">
  export interface FormatNumberProps extends Omit<Intl.NumberFormatOptions, 'style'> {
    /**
     * The `style` option of the `Intl` formatter
     */
    formatStyle?: Intl.NumberFormatOptions['style'] | undefined
    /**
     * The number to format
     */
    value: number
  }
</script>

<script lang="ts">
  import { formatNumber } from '@zag-js/utils/i18n'
  import { useLocaleContext } from '$lib/providers/locale'

  const { value, formatStyle, ...props }: FormatNumberProps = $props()
  const locale = useLocaleContext()
  const text = $derived(formatNumber(value, locale().locale, { ...props, style: formatStyle }))
</script>

{text}
