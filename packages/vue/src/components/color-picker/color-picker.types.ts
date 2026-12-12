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
   * Whether the user can dismiss it with Escape, an outside press or focus, or a swipe. A function is asked on each
   * attempt with its `reason` and `target`; return `false` to keep it open, like when there are unsaved changes.
   * @default true
   */
  dismissable?: colorPicker.Dismissable
  /**
   * The element to focus when the color picker closes. Set `false` to leave focus where it is, or return `null` to
   * focus the trigger.
   */
  finalFocusEl?: false | (() => HTMLElement | null)
  /**
   * The controlled color format to use
   */
  format?: colorPicker.ColorFormat
  /**
   * The colors the value can hold. A color outside it becomes the closest one inside, with the same lightness and hue.
   * `false` allows any color.
   * @default false
   */
  gamut?: false | import('@zag-js/utils/color').ColorGamut
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the color picker. Useful for composition.
   */
  ids?: colorPicker.ElementIds
  /**
   * The element to focus when the color picker opens. Set or return `false` to leave focus where it is, or return
   * `null` to focus the first tabbable element in the content.
   */
  initialFocusEl?: false | (() => HTMLElement | null | false) | null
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
   * The id of the popup this one belongs to, or `null` to keep it top-level. Omitted, it's inferred from the trigger
   * that opened it. Set it when a portal hides the owner, like a framework passing the enclosing popup's id.
   */
  parentId?: string | null
  /** Elements that keep pointer events and don't trigger a dismiss. */
  persistentElements?: (() => Element | null)[]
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
  /**
   * The localized labels of the color picker's parts, for assistive technology
   */
  translations?: colorPicker.IntlTranslations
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
