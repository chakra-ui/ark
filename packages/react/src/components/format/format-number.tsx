'use client'

import { formatNumber } from '@zag-js/utils/i18n'
import { useMemo } from 'react'
import { useLocaleContext } from '../../providers/locale/index.ts'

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

export const FormatNumber = (props: FormatNumberProps) => {
  const { locale } = useLocaleContext()

  const text = useMemo(() => {
    const { value, formatStyle, ...intlOptions } = props
    return formatNumber(value, locale, { ...intlOptions, style: formatStyle })
  }, [props, locale])

  return <>{text}</>
}

FormatNumber.displayName = 'FormatNumber'
