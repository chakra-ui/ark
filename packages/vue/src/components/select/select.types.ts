import type * as select from '@zag-js/select'
import type { CollectionItem, ListCollection } from '../collection/index.ts'

export interface RootProps<T extends CollectionItem> {
  /**
   * Whether the positioner overlaps the trigger so the selected item's text is
   * aligned with the trigger's value text. Only applies to mouse/keyboard input
   * and is automatically disabled for touch or when there is not enough space.
   * @default false
   */
  alignItemWithTrigger?: boolean
  /**
   * The autocomplete attribute for the hidden select. Enables browser autofill (e.g. "address-level1" for state).
   */
  autoComplete?: string
  /**
   * Whether the select should close after an item is selected
   * @default true
   */
  closeOnSelect?: boolean
  /**
   * The collection of items
   */
  collection: ListCollection<T>
  /**
   * The initial value of the highlighted item when opened.
   * Use when you don't need to control the highlighted value of the select.
   */
  defaultHighlightedValue?: string
  /**
   * Whether the select's open state is controlled by the user
   */
  defaultOpen?: boolean
  /**
   * The initial default value of the select when rendered.
   * Use when you don't need to control the value of the select.
   */
  defaultValue?: string[]
  /**
   * Whether the value can be cleared by clicking the selected item.
   *
   * **Note:** this is only applicable for single selection
   */
  deselectable?: boolean
  /**
   * Whether the select is disabled
   */
  disabled?: boolean
  /**
   * Whether the user can dismiss it with Escape, an outside press or focus. A function is asked on each attempt with
   * its `reason` and `target`; return `false` to keep it open.
   * @default true
   */
  dismissable?: select.Dismissable
  /**
   * The element to focus when the select closes. Return `null` to focus the trigger.
   */
  finalFocusEl?: false | (() => HTMLElement | null)
  /**
   * The associate form of the underlying select.
   */
  form?: string
  /**
   * The controlled key of the highlighted item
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
   * The ids of the elements in the select. Useful for composition.
   */
  ids?: Partial<{
    root: string
    content: string
    control: string
    trigger: string
    clearTrigger: string
    label: string
    hiddenSelect: string
    positioner: string
    item(id: string | number): string
    itemGroup(id: string | number): string
    itemGroupLabel(id: string | number): string
  }>
  /**
   * Element to receive focus when the select is opened. Defaults to the first
   * tabbable element inside the content (typically the list). Return `false` to skip moving focus.
   */
  initialFocusEl?: false | (() => HTMLElement | null | false) | null
  /**
   * Whether the select is invalid
   */
  invalid?: boolean
  /**
   * Whether to loop the keyboard navigation through the options
   * @default false
   */
  loopFocus?: boolean
  /**
   * The model value of the select
   */
  modelValue?: string[]
  /**
   * The most items `multiple` can select. Once reached, the other items are disabled.
   */
  maxSelected?: number
  /**
   * Whether the select blocks outside pointers and locks scroll while open
   * @default false
   */
  modal?: boolean
  /**
   * Whether to allow multiple selection
   */
  multiple?: boolean
  /**
   * The `name` attribute of the underlying select.
   */
  name?: string
  /**
   * Whether the select menu is open
   */
  open?: boolean
  /**
   * How many items Page Up and Page Down move the highlight by.
   * @default 10
   */
  pageSize?: number
  /**
   * The ARIA pattern of the popup. Drives `aria-haspopup` on the trigger and
   * the `role` of the content element.
   * - `"listbox"` (default) — content is a passthrough wrapper; the list bears `role="listbox"`.
   * - `"dialog"` — content is announced as a dialog; useful when composing search inputs, tabs, or other widgets inside the popup.
   *
   * @default "listbox"
   */
  popupType?: 'listbox' | 'dialog'
  /**
   * The positioning options of the menu.
   */
  positioning?: select.PositioningOptions
  /**
   * Whether the select is read-only
   */
  readOnly?: boolean
  /**
   * Whether the select is required
   */
  required?: boolean
  /**
   * Function to scroll to a specific index
   */
  scrollToIndexFn?: (details: select.ScrollToIndexDetails) => void
  /**
   * Specifies the localized strings that identifies the accessibility elements and their states
   */
  translations?: select.IntlTranslations
  /**
   * Whether the list keeps focus and points at the highlighted item with `aria-activedescendant`.
   * When `false`, the highlighted item takes focus. A select with a filter input always keeps focus in the input.
   *
   * @default true
   */
  virtualFocus?: boolean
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
   * The callback fired when the highlighted item changes.
   */
  highlightChange: [details: select.HighlightChangeDetails<T>]
  /**
   * Function called when the popup is opened
   */
  openChange: [details: select.OpenChangeDetails]
  /**
   * Function called when an item is selected
   */
  select: [details: select.SelectionDetails]
  /**
   * The callback fired when the selected item changes.
   */
  valueChange: [details: select.ValueChangeDetails<T>]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: string[]]
  /**
   * The callback fired when the open state changes.
   */
  'update:open': [open: boolean]
  /**
   * The callback fired when the highlighted value changes.
   */
  'update:highlightedValue': [value: string | null]
}
