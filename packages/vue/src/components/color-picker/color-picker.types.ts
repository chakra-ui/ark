import type * as colorPicker from '@zag-js/color-picker'

export interface RootProps {
  /**
   * Whether to close the color picker when a swatch is selected
   * @default false
   */
  closeOnSelect?: boolean
  /**
   * The initial color format when rendered.
   * Use when you don't need to control the color format of the color picker.
   * @default "rgba"
   */
  defaultFormat?: colorPicker.ColorFormat
  /**
   * The initial open state of the color picker when rendered.
   * Use when you don't need to control the open state of the color picker.
   */
  defaultOpen?: boolean
  /**
   * The initial color value when rendered.
   * Use when you don't need to control the color value of the color picker.
   * @default #000000
   */
  defaultValue?: colorPicker.Color
  /**
   * Whether the color picker is disabled
   */
  disabled?: boolean
  /**
   * Whether the user can dismiss it with Escape, an outside press or focus. A function is asked on each attempt with
   * its `reason` and `target`; return `false` to keep it open.
   * @default true
   */
  dismissable?: colorPicker.Dismissable
  /**
   * The element to focus when the color picker closes. Return `null` to focus the trigger.
   */
  finalFocusEl?: () => HTMLElement | null
  /**
   * The controlled color format to use
   */
  format?: colorPicker.ColorFormat
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the color picker. Useful for composition.
   */
  ids?: colorPicker.ElementIds
  /**
   * The initial focus element when the color picker is opened.
   * Return `false` to skip moving focus, or `null` to use the default.
   */
  initialFocusEl?: (() => HTMLElement | null | false) | null
  /**
   * Whether to render the color picker inline
   */
  inline?: boolean
  /**
   * Whether the color picker is invalid
   */
  invalid?: boolean
  /**
   * The current locale. Based on the BCP 47 definition.
   * @default "en-US"
   */
  locale?: string
  /**
   * The v-model value of the color picker
   */
  modelValue?: colorPicker.Color
  /**
   * The name for the form input
   */
  name?: string
  /**
   * The controlled open state of the color picker
   */
  open?: boolean
  /**
   * The positioning options for the color picker
   */
  positioning?: colorPicker.PositioningOptions
  /**
   * Whether the color picker is read-only
   */
  readOnly?: boolean
  /**
   * Whether the color picker is required
   */
  required?: boolean
}

export type RootEmits = {
  /**
   * Function called when the color format changes
   */
  formatChange: [details: colorPicker.FormatChangeDetails]
  /**
   * Handler that is called when the user opens or closes the color picker.
   */
  openChange: [details: colorPicker.OpenChangeDetails]
  /**
   * Handler that is called when the value changes, as the user drags.
   */
  valueChange: [details: colorPicker.ValueChangeDetails]
  /**
   * Handler that is called when the user stops dragging.
   */
  valueChangeEnd: [details: colorPicker.ValueChangeDetails]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: colorPicker.Color]
  /**
   * Function called when the animation ends in the open state
   */
  enterComplete: []
  /**
   * Function called when the animation ends in the closed state
   */
  exitComplete: []
  /**
   * The callback fired when the open state changes.
   */
  'update:open': [open: boolean]
  /**
   * The callback fired when the format changes.
   */
  'update:format': [format: colorPicker.ColorFormat]
}
