import type * as segmentGroup from '@zag-js/segmented-control'

export interface RootProps {
  /**
   * The initial value of the checked item when rendered.
   * Use when you don't need to control the value of the segmented control.
   */
  defaultValue?: string | null
  /**
   * If `true`, the segmented control will be disabled
   */
  disabled?: boolean
  /**
   * The id of the form the hidden input belongs to
   */
  form?: string
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the segmented control. Useful for composition.
   */
  ids?: segmentGroup.ElementIds
  /**
   * If `true`, the segmented control is marked as invalid.
   */
  invalid?: boolean
  /**
   * Whether arrow keys wrap from the last item to the first
   * @default true
   */
  loopFocus?: boolean
  /**
   * The v-model value of the segment group
   */
  modelValue?: string | null
  /**
   * The name of the hidden input, for form submission
   */
  name?: string
  /**
   * Orientation of the segmented control
   * @default "horizontal"
   */
  orientation?: 'horizontal' | 'vertical'
  /**
   * Whether the indicator moves to the hovered item as a preview. It goes back to the checked item
   * when the pointer leaves the control. Hovering doesn't change the value.
   */
  previewOnHover?: boolean
  /**
   * Whether the segmented control is read-only. Arrow keys still move focus, but nothing changes the value.
   */
  readOnly?: boolean
  /**
   * If `true`, the segmented control is marked as required.
   */
  required?: boolean
}

export type RootEmits = {
  /**
   * Function called once an item is checked
   */
  valueChange: [details: segmentGroup.ValueChangeDetails]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: string | null]
}
