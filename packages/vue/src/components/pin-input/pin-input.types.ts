import type * as pinInput from '@zag-js/pin-input'

export interface RootProps {
  /**
   * Whether to auto-focus the first input.
   */
  autoFocus?: boolean
  /**
   * Whether to auto-submit the owning form when all inputs are filled.
   */
  autoSubmit?: boolean
  /**
   * The number of pin input fields.
   */
  count: number
  /**
   * The initial value of the the pin input when rendered.
   * Use when you don't need to control the value of the pin input.
   */
  defaultValue?: string[]
  /**
   * Whether the inputs are disabled
   */
  disabled?: boolean
  /**
   * The associate form of the underlying input element.
   */
  form?: string
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the pin input. Useful for composition.
   */
  ids?: pinInput.ElementIds
  /**
   * The keyboard to show on touch devices.
   * Defaults to `numeric` for a numeric `validationType` or OTP inputs, and `text` otherwise.
   */
  inputMode?: 'numeric' | 'decimal' | 'tel' | 'text' | 'none'
  /**
   * Whether the pin input is in the invalid state
   */
  invalid?: boolean
  /**
   * If `true`, the input's value will be masked just like `type=password`
   */
  mask?: boolean
  /**
   * The v-model value of the pin input
   */
  modelValue?: string[]
  /**
   * The name of the input element. Useful for form submission.
   */
  name?: string
  /**
   * Function to normalize typed or pasted text, such as uppercasing it.
   * @example (value) => value.toUpperCase()
   */
  normalizeValue?: (value: string) => string
  /**
   * If `true`, the pin input component signals to its fields that they should
   * use `autocomplete="one-time-code"`.
   */
  otp?: boolean
  /**
   * The regular expression that the user-entered input value is checked against.
   */
  pattern?: string
  /**
   * Whether the pin input is in the valid state
   */
  readOnly?: boolean
  /**
   * Whether the pin input is required
   */
  required?: boolean
  /**
   * Specifies the localized strings that identifies the accessibility elements and their states
   */
  translations?: pinInput.IntlTranslations
  /**
   * Which characters the inputs accept.
   * @default "numeric"
   */
  validationType?: 'numeric' | 'alphanumeric' | 'alphabetic'
}

export type RootEmits = {
  /**
   * Function called on input change
   */
  valueChange: [details: pinInput.ValueChangeDetails]
  /**
   * Function called when all inputs have valid values
   */
  valueComplete: [details: pinInput.ValueChangeDetails]
  /**
   * Function called when an invalid value is entered
   */
  valueInvalid: [details: pinInput.ValueInvalidDetails]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: string[]]
}
