'use client'

import { formatNumber } from '@zag-js/utils/i18n'
import { useMemo } from 'react'
import { useLocaleContext } from '../../providers/locale/index.ts'
import { type FormatOptionProps, toFormatOptions } from './format-options.ts'

export interface FormatNumberProps extends FormatOptionProps<Intl.NumberFormatOptions> {
  /**
   * The number to format
   */
  value: number
}

export const FormatNumber = (props: FormatNumberProps) => {
  const { locale } = useLocaleContext()

  const text = useMemo(() => {
    const { value, ...options } = props
    return formatNumber(value, locale, toFormatOptions<Intl.NumberFormatOptions>(options))
  }, [props, locale])

  return <>{text}</>
}

FormatNumber.displayName = 'FormatNumber'
