import type * as editable from '@zag-js/editable'

export interface RootProps {
  /**
   * How the preview starts editing. With `"click"` or `"dblclick"`, the preview is a button, so `Enter`, `Space`
   * and `F2` also start it.
   *
   * - `"click"`: a click
   * - `"dblclick"`: a double-click
   * - `"manual"`: the preview is plain text; only `api.edit()` or `editingValue` start editing
   *
   * @default "click"
   */
  activationMode?: editable.ActivationMode
  /**
   * Whether an item can be edited. An item that can't shows plain text.
   */
  canEdit?: (value: string) => boolean
  /**
   * The item being edited when rendered. A single field uses `""`.
   */
  defaultEditingValue?: string | null
  /**
   * Whether the editable is disabled.
   */
  disabled?: boolean
  /**
   * The v-model:editingValue of the editable. The item being edited, or `null`. A single field uses `""`.
   */
  editingValue?: string | null
  /**
   * The element to receive focus when an edit ends. By default, focus returns to the element that started the
   * edit, or the item's preview.
   */
  finalFocusEl?: () => HTMLElement | null
  /**
   * Returns an item's text: what its preview shows and what fills the input when editing starts.
   * Parts without a `value` belong to the item `""`, so a single field can ignore the argument.
   */
  getValueText: (value: string) => string
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the editable. Useful for composition.
   */
  ids?: editable.ElementIds
  /**
   * Whether the text can be committed. Return `false` to keep editing, with the text as typed.
   */
  validate?: (details: editable.ValidateDetails) => boolean
}

export type RootEmits = {
  /**
   * Called when an edit is cancelled.
   */
  cancel: [details: editable.CancelDetails]
  /**
   * Called when an edit commits text that changed.
   */
  commit: [details: editable.CommitDetails]
  /**
   * Called when an edit starts or ends.
   */
  editingValueChange: [details: editable.EditingValueChangeDetails]
  /**
   * Called when a press or focus happens outside the input, before it ends editing. Call `preventDefault()` to keep
   * editing, for example when the target is your own Save or Cancel button.
   */
  interactOutside: [details: editable.InteractOutsideDetails]
  /**
   * The callback fired when the item being edited changes.
   */
  'update:editingValue': [editingValue: string | null]
}
