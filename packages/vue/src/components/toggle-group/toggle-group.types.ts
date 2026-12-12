import type * as toggleGroup from '@zag-js/toggle-group'

export interface RootProps {
  /**
   * The initial selected value of the toggle group when rendered.
   * Use when you don't need to control the selected value of the toggle group.
   */
  defaultValue?: string[]
  /**
   * Whether the last pressed item can be unpressed, leaving the selection empty.
   *
   * @default true
   */
  deselectable?: boolean
  /**
   * Whether the toggle group and all its items are disabled.
   */
  disabled?: boolean
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the toggle group. Useful for composition.
   */
  ids?: toggleGroup.ElementIds
  /**
   * Whether to loop focus inside the toggle group.
   * @default true
   */
  loopFocus?: boolean
  /**
   * The v-model value of the toggle group
   */
  modelValue?: string[]
  /**
   * Whether several items can be pressed at once.
   */
  multiple?: boolean
  /**
   * The orientation of the toggle group.
   * @default "horizontal"
   */
  orientation?: toggleGroup.Orientation
  /**
   * Whether to use roving tab index to manage focus.
   * @default true
   */
  rovingFocus?: boolean
}

export type RootEmits = {
  /**
   * Function called when the pressed items change.
   */
  valueChange: [details: toggleGroup.ValueChangeDetails]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: string[]]
}
