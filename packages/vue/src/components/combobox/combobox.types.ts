import type * as combobox from '@zag-js/combobox'
import type { CollectionItem, ListCollection } from '../collection/index.ts'

export interface RootProps<T extends CollectionItem> {
  /**
   * Whether to allow typing custom values in the input
   */
  allowCustomValue?: boolean
  /**
   * Whether to autofocus the input on mount
   */
  autoFocus?: boolean
  /**
   * Whether to highlight the first matching item as the user types
   */
  autoHighlight?: boolean
  /**
   * Whether to close the combobox when an item is selected.
   */
  closeOnSelect?: boolean
  /**
   * The collection of items
   */
  collection?: ListCollection<T>
  /**
   * The initial highlighted value of the combobox when rendered.
   * Use when you don't need to control the highlighted value of the combobox.
   */
  defaultHighlightedValue?: string
  /**
   * The initial value of the combobox's input when rendered.
   * Use when you don't need to control the value of the combobox's input.
   * @default ""
   */
  defaultInputValue?: string
  /**
   * The initial open state of the combobox when rendered.
   * Use when you don't need to control the open state of the combobox.
   */
  defaultOpen?: boolean
  /**
   * The initial value of the combobox's selected items when rendered.
   * Use when you don't need to control the value of the combobox's selected items.
   * @default []
   */
  defaultValue?: string[]
  /**
   * Whether the combobox is disabled
   */
  disabled?: boolean
  /**
   * Whether the user can dismiss it with Escape, an outside press or focus, or a swipe. A function is asked on each
   * attempt with its `reason` and `target`; return `false` to keep it open, like when there are unsaved changes.
   * @default true
   */
  dismissable?: combobox.Props['dismissable']
  /**
   * The associate form of the combobox.
   */
  form?: string
  /**
   * The controlled highlighted value of the combobox
   */
  highlightedValue?: string
  /**
   * Whether moving the pointer over an item highlights it. Turn it off to style `:hover` apart from
   * `[data-highlighted]`, which then only follows the keyboard.
   * @default true
   */
  highlightOnHover?: boolean
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the combobox. Useful for composition.
   */
  ids?: Partial<{
    root: string
    label: string
    control: string
    input: string
    content: string
    trigger: string
    clearTrigger: string
    item(id: string, index?: number): string
    positioner: string
    itemGroup(id: string | number): string
    itemGroupLabel(id: string | number): string
  }>
  /**
   * Whether the list renders inline: always open, not positioned or dismissable
   */
  inline?: boolean
  /**
   * The controlled value of the combobox's input
   */
  inputValue?: string
  /**
   * Whether the combobox is invalid
   */
  invalid?: boolean
  /**
   * Whether the results are being loaded (e.g. fetched from a server).
   *
   * While loading, the listbox is marked with `aria-busy`, the loading message is
   * announced instead of the result count, and "no results" is never announced.
   */
  loading?: boolean
  /**
   * Whether to loop the keyboard navigation through the items
   * @default true
   */
  loopFocus?: boolean
  /**
   * The maximum number of items that can be selected when `multiple` is `true`
   */
  maxSelected?: number
  /**
   * The v-model value of the combobox
   */
  modelValue?: string[]
  /**
   * Whether the list blocks outside pointers and locks scroll while open. The input, triggers and chips stay usable.
   * Ignored when `inline` is set.
   * @default false
   */
  modal?: boolean
  /**
   * Whether to allow multiple selection.
   *
   * **Good to know:** When `multiple` is `true`, the `selectionBehavior` is automatically set to `clear`.
   * It is recommended to render the selected items in a separate container.
   */
  multiple?: boolean
  /**
   * The `name` of the hidden input that submits the value. Render it with `Combobox.HiddenInput`
   */
  name?: string
  /**
   * Function to navigate to the selected item
   */
  navigate?: (details: combobox.NavigateDetails) => void
  /**
   * Function called to create an item from the input text when it matches no item.
   * Return the new item's value to select it, or a Promise to create it on a server.
   */
  onCreate?: combobox.Props['onCreate']
  /**
   * The controlled open state of the combobox
   */
  open?: boolean
  /**
   * Whether to show the combobox when the input value changes
   * @default true
   */
  openOnChange?: boolean | ((details: combobox.InputValueChangeDetails) => boolean)
  /**
   * Whether to open the combobox popup on initial click on the input
   * @default false
   */
  openOnClick?: boolean
  /**
   * Whether to open the combobox on arrow key press
   * @default true
   */
  openOnKeyPress?: boolean
  /**
   * The number of items to move the highlight by with Page Up and Page Down
   * @default 10
   */
  pageSize?: number
  /**
   * The placeholder text of the combobox's input
   */
  placeholder?: string
  /**
   * The ARIA pattern of the popup. Drives `aria-haspopup` on the trigger, the
   * `role` of the content element, the trigger's keyboard handling, and the
   * label's click target.
   * - `"listbox"` (default) — input-driven combobox; popup is a passive listbox.
   * - `"dialog"` — popover-style combobox; popup is announced as a dialog,
   *   trigger is keyboard-active, label-click focuses the trigger.
   *
   * @default "listbox"
   */
  popupType?: 'listbox' | 'dialog'
  /**
   * The positioning options to dynamically position the menu
   * @default { placement: "bottom-start" }
   */
  positioning?: combobox.PositioningOptions
  /**
   * Whether the combobox is readonly. This puts the combobox in a "non-editable" mode
   * but the user can still interact with it
   */
  readOnly?: boolean
  /**
   * Whether the combobox is required
   */
  required?: boolean
  /**
   * Function to scroll to a specific index
   */
  scrollToIndexFn?: (details: combobox.ScrollToIndexDetails) => void
  /**
   * The behavior of the combobox input when an item is selected
   *
   * - `replace`: The selected item string is set as the input value
   * - `clear`: The input value is cleared
   * - `preserve`: The input value is preserved
   *
   * @default "replace"
   */
  selectionBehavior?: 'clear' | 'replace' | 'preserve'
  /**
   * Specifies the localized strings that identifies the accessibility elements and their states
   */
  translations?: combobox.IntlTranslations
}

export type RootEmits<T extends CollectionItem> = {
  /**
   * Function called when the animation ends in the open state
   */
  enterComplete: []
  /**
   * Function called when the animation ends in the closed state
   */
  exitComplete: []
  /**
   * Function called when an item is highlighted using the pointer
   * or keyboard navigation.
   */
  highlightChange: [details: combobox.HighlightChangeDetails<T>]
  /**
   * Function called when the input's value changes
   */
  inputValueChange: [details: combobox.InputValueChangeDetails]
  /**
   * Function called when the popup is opened
   */
  openChange: [details: combobox.OpenChangeDetails]
  /**
   * Function called when a new item is selected
   */
  valueChange: [details: combobox.ValueChangeDetails<T>]
  /**
   * Function called when an item is selected
   */
  select: [details: { value: string[]; itemValue: string }]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: string[]]
  /**
   * The callback fired when the highlighted value changes.
   */
  'update:highlightedValue': [value: string | null]
  /**
   * The callback fired when the input value changes.
   */
  'update:inputValue': [value: string]
  /**
   * The callback fired when the open state changes.
   */
  'update:open': [value: boolean]
}
