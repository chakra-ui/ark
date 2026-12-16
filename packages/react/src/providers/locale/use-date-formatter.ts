'use client'

import { DateFormatter } from '@internationalized/date'
import { useMemo } from 'react'
import { useLocaleContext } from './use-locale-context.ts'

export interface UseDateFormatterProps extends Intl.DateTimeFormatOptions {
  locale?: string
}

export function useDateFormatter(props: UseDateFormatterProps = {}): DateFormatter {
  const env = useLocaleContext()
  const locale = props.locale ?? env.locale
  const { locale: _, ...options } = props
  const key = JSON.stringify(options)
  return useMemo(() => new DateFormatter(locale, JSON.parse(key)), [locale, key])
}
