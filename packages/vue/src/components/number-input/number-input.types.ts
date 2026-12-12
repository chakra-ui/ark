import type * as numberInput from '@zag-js/number-input'

export interface RootProps {
  /**
   * Whether to allow mouse wheel to change the value
   */
  allowMouseWheel?: boolean
  /**
   * Whether a typed value can stay outside the min/max range instead of being clamped on blur or Enter.
   * The value is then reported as invalid. Stepping always stays within the range.
   * @default false
   */
  allowOutOfRange?: boolean
  /**
   * The initial value when rendered.
   * Use when you don't need to control the value.
   */
  defaultValue?: number | null
  /**
   * Whether the number input is disabled.
   */
  disabled?: boolean
  /**
   * Whether to focus input when the value changes
   * @default true
   */
  focusInputOnChange?: boolean
  /**
   * The associate form of the input element.
   */
  form?: string
  /**
   * The options to pass to the `Intl.NumberFormat` constructor
   */
  formatOptions?: Intl.NumberFormatOptions
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the number input. Useful for composition.
   */
  ids?: Partial<{
    root: string
    label: string
    input: string
    incrementTrigger: string
    decrementTrigger: string
    scrubber: string
    scrubberCursor: string
    hiddenInput: string
  }>
  /**
   * Hints at the type of data that might be entered by the user. It also determines
   * the type of keyboard shown to the user on mobile devices.
   * Defaults to `"text"` on iPhone when negatives are allowed, otherwise `"decimal"`.
   */
  inputMode?: numberInput.InputMode
  /**
   * Whether the number input value is invalid.
   */
  invalid?: boolean
  /**
   * Step value when Shift key is held (large increments).
   * @default step * 10
   */
  largeStep?: number
  /**
   * The current locale. Based on the BCP 47 definition.
   * @default "en-US"
   */
  locale?: string
  /**
   * The maximum value of the number input
   */
  max?: number
  /**
   * The minimum value of the number input
   */
  min?: number
  /**
   * The v-model value of the number input
   */
  modelValue?: number | null
  /**
   * The name attribute of the number input. Useful for form submission.
   */
  name?: string
  /**
   * The pattern used to check the <input> element's value against
   *
   * @default "-?[0-9]*(.[0-9]+)?"
   */
  pattern?: string
  /**
   * Whether the number input is readonly
   */
  readOnly?: boolean
  /**
   * Whether the number input is required
   */
  required?: boolean
  /**
   * The direction of scrubbing.
   * @default "horizontal"
   */
  scrubberDirection?: 'horizontal' | 'vertical'
  /**
   * How many pixels the pointer must move to change the value by one step.
   * Higher values mean more precise control. Lower values mean more sensitivity.
   * @default 2
   */
  scrubberPixelSensitivity?: number
  /**
   * Distance in pixels before the virtual cursor wraps around.
   * When not set, the viewport bounds are used (default behavior).
   */
  scrubberTeleportDistance?: number
  /**
   * Step value when Alt/Option key is held (fine control).
   * @default step * 0.1
   */
  smallStep?: number
  /**
   * Whether stepping snaps the value to a multiple of `step`, counted from `min`.
   * @default false
   */
  snapOnStep?: boolean
  /**
   * Whether to spin the value when the increment/decrement button is pressed
   * @default true
   */
  spinOnPress?: boolean
  /**
   * The amount to increment or decrement the value by
   * @default 1
   */
  step?: number
  /**
   * Specifies the localized strings that identifies the accessibility elements and their states
   */
  translations?: numberInput.IntlTranslations
}

export type RootEmits = {
  /**
   * Function invoked when the number input is focused
   */
  focusChange: [details: numberInput.FocusChangeDetails]
  /**
   * Function invoked when the value changes
   */
  valueChange: [details: numberInput.ValueChangeDetails]
  /**
   * Function invoked when the value settles: the input is blurred or `Enter` is pressed, a stepper
   * or scrub gesture ends, or a key or wheel step completes.
   */
  valueCommit: [details: numberInput.ValueChangeDetails]
  /**
   * Function invoked when the value overflows or underflows the min/max range
   */
  valueInvalid: [details: numberInput.ValueInvalidDetails]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: number | null]
}
