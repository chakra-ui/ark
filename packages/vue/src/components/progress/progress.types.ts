import type * as progress from '@zag-js/progress'

export interface RootProps {
  /**
   * The options to use for formatting the value.
   * @default { style: "percent" }
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat
   */
  formatOptions?: Intl.NumberFormatOptions
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the progress bar. Useful for composition.
   */
  ids?: progress.ElementIds
  /**
   * The locale to use for formatting the value.
   * @default "en-US"
   */
  locale?: string
  /**
   * The maximum allowed value of the progress bar.
   * @default 100
   */
  max?: number
  /**
   * The minimum allowed value of the progress bar.
   * @default 0
   */
  min?: number
  /**
   * The orientation of the element.
   * @default "horizontal"
   */
  orientation?: 'horizontal' | 'vertical'
  /**
   * The localized messages to use.
   */
  translations?: progress.IntlTranslations
  /**
   * The value of the progress bar. `null` makes it indeterminate.
   * @default min
   */
  value?: number | null
}
