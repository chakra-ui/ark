<script module lang="ts">
  import type { FormatOptionProps } from './format-options'

  export interface FormatNumberProps extends FormatOptionProps<Intl.NumberFormatOptions> {
    /**
     * The number to format
     */
    value: number
  }
</script>

<script lang="ts">
  import { formatNumber } from '@zag-js/utils/i18n'
  import { useLocaleContext } from '$lib/providers/locale'
  import { toFormatOptions } from './format-options'

  const { value, ...props }: FormatNumberProps = $props()
  const locale = useLocaleContext()
  const text = $derived(formatNumber(value, locale().locale, toFormatOptions<Intl.NumberFormatOptions>(props)))
</script>

{text}
