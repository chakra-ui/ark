<script module lang="ts">
  import type { FormatOptionProps } from './format-options'

  export interface FormatRelativeTimeProps extends FormatOptionProps<Intl.RelativeTimeFormatOptions> {
    /**
     * The date to format
     */
    value: Date
  }
</script>

<script lang="ts">
  import { formatRelativeTime } from '@zag-js/utils/i18n'
  import { useLocaleContext } from '$lib/providers/locale'
  import { toFormatOptions } from './format-options'

  let { value, ...props }: FormatRelativeTimeProps = $props()

  const locale = useLocaleContext()
  const text = $derived(
    formatRelativeTime(value, locale().locale, toFormatOptions<Intl.RelativeTimeFormatOptions>(props)),
  )
</script>

{text}
