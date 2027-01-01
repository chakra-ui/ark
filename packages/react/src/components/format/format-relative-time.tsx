'use client'

import { formatRelativeTime } from '@zag-js/utils/i18n'
import { useMemo } from 'react'
import { useLocaleContext } from '../../providers/locale/index.ts'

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
  const { locale } = useLocaleContext()
  const text = useMemo(() => {
    const { value, formatStyle, ...intlOptions } = props
    return formatRelativeTime(value, locale, { ...intlOptions, style: formatStyle })
  }, [props, locale])
  return <>{text}</>
}

FormatRelativeTime.displayName = 'FormatRelativeTime'
