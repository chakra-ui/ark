import { formatNumber } from '@zag-js/utils/i18n'
import { createMemo } from 'solid-js'
import { useLocaleContext } from '../../providers/index.tsx'
import { type FormatOptionProps, toFormatOptions } from './format-options.ts'

export interface FormatNumberProps extends FormatOptionProps<Intl.NumberFormatOptions> {
  /**
   * The number to format
   */
  value: number
}

export const FormatNumber = (props: FormatNumberProps) => {
  const ctx = useLocaleContext()
  const text = createMemo(() => {
    const { value, ...options } = props
    return formatNumber(value, ctx().locale, toFormatOptions<Intl.NumberFormatOptions>(options))
  })

  return <>{text()}</>
}
