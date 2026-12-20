import type * as cascadeSelect from '@zag-js/cascade-select'
import type { TreeCollection, TreeNode as CascadeSelectNode } from '../collection/index.ts'

export interface RootProps<T extends CascadeSelectNode> {
  /**
   * Whether parent (branch) items can be selectable
   */
  allowParentSelection?: boolean
  /**
   * Whether the cascade-select should close when an item is selected
   * @default true
   */
  closeOnSelect?: boolean
  /**
   * The tree collection data
   */
  collection: TreeCollection<T>
  /**
   * The initial value of the cascade-select when rendered.
   * Use when you don't need to control the value.
   */
  defaultValue?: string[][]
  /**
   * The initial open state of the cascade-select when rendered.
   * Use when you don't need to control the open state.
   */
  defaultOpen?: boolean
  /**
   * The initial highlighted value of the cascade-select when rendered.
   */
  defaultHighlightedValue?: string[]
  /**
   * Whether the cascade-select is disabled
   */
  disabled?: boolean
  /**
   * Whether the user can dismiss it with Escape, an outside press or focus. A function is asked on each attempt with
   * its `reason` and `target`; return `false` to keep it open.
   * @default true
   */
  dismissable?: cascadeSelect.Props['dismissable']
  /**
   * The element to focus when the cascade select closes. Set `false` to leave focus where it is, or return `null` to
   * focus the trigger.
   */
  finalFocusEl?: false | (() => HTMLElement | null)
  /**
   * The associate form of the underlying input element
   */
  form?: string
  /**
   * Function to format the display value
   */
  formatValue?: (selectedItems: T[][]) => string
  /**
   * The controlled highlighted value of the cascade-select
   */
  highlightedValue?: string[]
  /**
   * What triggers highlighting of items
   * @default "click"
   */
  highlightTrigger?: 'click' | 'hover'
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the cascade-select elements. Useful for composition.
   */
  ids?: cascadeSelect.ElementIds
  /**
   * The element to focus when the cascade select opens. Set or return `false` to leave focus where it is, or return
   * `null` to focus the content.
   */
  initialFocusEl?: false | (() => HTMLElement | null | false) | null
  /**
   * Whether the cascade-select is invalid
   */
  invalid?: boolean
  /**
   * Whether the cascade-select should loop focus when navigating with keyboard
   * @default false
   */
  loopFocus?: boolean
  /**
   * The v-model value of the cascade-select
   */
  modelValue?: string[][]
  /**
   * Whether to allow multiple selections
   * @default false
   */
  multiple?: boolean
  /**
   * The name attribute of the underlying input element
   */
  name?: string
  /**
   * The controlled open state of the cascade-select
   */
  open?: boolean
  /**
   * The positioning options for the cascade-select content
   */
  positioning?: cascadeSelect.PositioningOptions
  /**
   * Whether the cascade-select is read-only
   */
  readOnly?: boolean
  /**
   * Whether the cascade-select is required
   */
  required?: boolean
  /**
   * Function to scroll to a specific index in a list
   */
  scrollToIndexFn?: (details: cascadeSelect.ScrollToIndexDetails) => void
}

export type RootEmits = {
  /**
   * Function called when the animation ends in the open state
   */
  enterComplete: []
  /**
   * Function called when the animation ends in the closed state
   */
  exitComplete: []
  /**
   * Function called when the highlighted value changes
   */
  highlightChange: [details: cascadeSelect.HighlightChangeDetails]
  /**
   * Function called when the open state changes
   */
  openChange: [details: cascadeSelect.OpenChangeDetails]
  /**
   * Function called when the value changes
   */
  valueChange: [details: cascadeSelect.ValueChangeDetails]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: string[][]]
  /**
   * The callback fired when the open state changes.
   */
  'update:open': [open: boolean]
  /**
   * The callback fired when the highlighted value changes.
   */
  'update:highlightedValue': [value: string[]]
}
