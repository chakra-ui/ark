import type * as numberFlow from '@zag-js/number-flow'

export interface RootProps {
  /**
   * How screen readers announce the new value once it settles.
   * @default "off"
   */
  'aria-live'?: numberFlow.AriaLive
  /**
   * The `Intl.NumberFormat` options.
   */
  formatOptions?: Intl.NumberFormatOptions
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements. Useful for composition.
   */
  ids?: Partial<{ root: string; valueText: string }>
  /**
   * The current locale. Based on the BCP 47 definition.
   * @default "en-US"
   */
  locale?: string
  /**
   * Text before the number. It doesn't spin.
   */
  prefix?: string
  /**
   * How each digit travels to its new value.
   * - `auto`: every digit rolls the way the value moved
   * - `shorter`: each digit takes its own shortest path
   * - `increasing` / `decreasing`: every digit always rolls up or down, like a countdown clock
   * - `continuous`: digits spin through every value in between
   * @default "auto"
   */
  spinMode?: numberFlow.SpinMode
  /**
   * The timing of the digit spin. `stagger` delays each digit after the one to its left.
   * Unset fields keep the default spring easing.
   * @default { duration: "900ms", stagger: "0ms" }
   */
  spinTiming?: numberFlow.SpinTimingOptions
  /**
   * Text after the number. It doesn't spin.
   */
  suffix?: string
  /**
   * The timing of the width change when digits are added or removed.
   * Unset fields keep the default spring easing.
   * @default { duration: "900ms" }
   */
  transformTiming?: numberFlow.TimingOptions
  /**
   * The number to show. Pass a new one to roll to it.
   * @default 0
   */
  value?: number
}

export type RootEmits = {
  /**
   * Called when every digit has settled.
   */
  spinEnd: [details: numberFlow.SpinDetails]
  /**
   * Called when the digits start spinning to a new value.
   */
  spinStart: [details: numberFlow.SpinDetails]
}
