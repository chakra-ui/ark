<script module lang="ts">
  export interface FormatRelativeTimeProps extends Omit<Intl.RelativeTimeFormatOptions, 'style'> {
    /**
     * The `style` option of the `Intl` formatter
     */
    formatStyle?: Intl.RelativeTimeFormatOptions['style'] | undefined
    /**
     * The date to format
     */
    value: Date
  }
</script>

<script lang="ts">
  import { formatRelativeTime } from '@zag-js/utils/i18n'
  import { useLocaleContext } from '$lib/providers/locale'

  let { value, formatStyle, ...props }: FormatRelativeTimeProps = $props()

  const locale = useLocaleContext()
  const text = $derived(formatRelativeTime(value, locale().locale, { ...props, style: formatStyle }))
</script>

{text}
