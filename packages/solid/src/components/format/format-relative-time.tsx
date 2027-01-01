import { formatRelativeTime } from '@zag-js/utils/i18n'
import { createMemo } from 'solid-js'
import { useLocaleContext } from '../../providers/locale/index.tsx'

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

export const FormatRelativeTime = (props: FormatRelativeTimeProps) => {
  const ctx = useLocaleContext()
  const text = createMemo(() => {
    const { value, formatStyle, ...intlOptions } = props
    return formatRelativeTime(value, ctx().locale, { ...intlOptions, style: formatStyle })
  })
  return <>{text()}</>
}
