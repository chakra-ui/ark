import { formatRelativeTime } from '@zag-js/utils/i18n'
import { createMemo } from 'solid-js'
import { useLocaleContext } from '../../providers/locale/index.tsx'
import { type FormatOptionProps, toFormatOptions } from './format-options.ts'

export interface FormatRelativeTimeProps extends FormatOptionProps<Intl.RelativeTimeFormatOptions> {
  /**
   * The date to format
   */
  value: Date
}

export const FormatRelativeTime = (props: FormatRelativeTimeProps) => {
  const ctx = useLocaleContext()
  const text = createMemo(() => {
    const { value, ...options } = props
    return formatRelativeTime(value, ctx().locale, toFormatOptions<Intl.RelativeTimeFormatOptions>(options))
  })
  return <>{text()}</>
}
