import type * as tabs from '@zag-js/tabs'

export interface RootProps {
  /**
   * The activation mode of the tabs. Can be `manual` or `automatic`
   * - `manual`: Tabs are activated when clicked or press `enter` key.
   * - `automatic`: Tabs are activated when receiving focus
   *
   * @default "automatic"
   */
  activationMode?: 'manual' | 'automatic'
  /**
   * The initial selected tab value when rendered.
   * Use when you don't need to control the selected tab value.
   */
  defaultValue?: string | null
  /**
   * Whether the active tab can be deselected when clicking on it.
   */
  deselectable?: boolean
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the tabs. Useful for composition.
   */
  ids?: tabs.ElementIds
  /**
   * Whether the keyboard navigation will loop from last tab to first, and vice versa.
   * @default true
   */
  loopFocus?: boolean
  /**
   * The v-model value of the tabs
   */
  modelValue?: string | null
  /**
   * Function to navigate to the selected tab when clicking on it.
   * Useful if tab triggers are anchor elements.
   */
  navigate?: ((details: tabs.NavigateDetails) => void) | null
  /**
   * The orientation of the tabs. Can be `horizontal` or `vertical`
   * - `horizontal`: only left and right arrow key navigation will work.
   * - `vertical`: only up and down arrow key navigation will work.
   *
   * @default "horizontal"
   */
  orientation?: 'horizontal' | 'vertical'
  /**
   * Whether the indicator moves to the hovered tab as a preview. It goes back to the selected tab
   * when the pointer leaves the list. Hovering doesn't change the value.
   */
  previewOnHover?: boolean
  /**
   * Specifies the localized strings that identifies the accessibility elements and their states
   */
  translations?: tabs.IntlTranslations
  /**
   * Whether the tabs use virtual focus instead of roving tabindex.
   *
   * When `true`, triggers receive no DOM focus — arrow keys update `focusedValue`
   * and all triggers remain `tabIndex: -1`. Useful when tabs live inside another
   * widget that manages focus (e.g. a combobox).
   *
   * @default false
   */
  virtualFocus?: boolean
}

export type RootEmits = {
  /**
   * Callback to be called when the focused tab changes
   */
  focusChange: [details: tabs.FocusChangeDetails]
  /**
   * Callback to be called when the selected/active tab changes
   */
  valueChange: [details: tabs.ValueChangeDetails]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: string | null]
}
