'use client'

import { formatRelativeTime } from '@zag-js/utils/i18n'
import { useMemo } from 'react'
import { useLocaleContext } from '../../providers/locale/index.ts'
import { type FormatOptionProps, toFormatOptions } from './format-options.ts'

export interface FormatRelativeTimeProps extends FormatOptionProps<Intl.RelativeTimeFormatOptions> {
  /**
   * The date to format
   */
  value: Date
}

export const FormatRelativeTime = (props: FormatRelativeTimeProps) => {
  const { locale } = useLocaleContext()
  const text = useMemo(() => {
    const { value, ...options } = props
    return formatRelativeTime(value, locale, toFormatOptions<Intl.RelativeTimeFormatOptions>(options))
  }, [props, locale])
  return <>{text}</>
}

FormatRelativeTime.displayName = 'FormatRelativeTime'
