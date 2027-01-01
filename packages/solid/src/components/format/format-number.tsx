import { formatNumber } from '@zag-js/utils/i18n'
import { createMemo } from 'solid-js'
import { useLocaleContext } from '../../providers/index.tsx'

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
  const ctx = useLocaleContext()
  const text = createMemo(() => {
    const { value, formatStyle, ...intlOptions } = props
    return formatNumber(value, ctx().locale, { ...intlOptions, style: formatStyle })
  })

  return <>{text()}</>
}
