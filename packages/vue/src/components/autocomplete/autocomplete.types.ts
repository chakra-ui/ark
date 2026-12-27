import type * as autocomplete from '@zag-js/autocomplete'
import type { CollectionItem, ListCollection } from '../collection/index.ts'

export interface RootProps<T extends CollectionItem> {
  /**
   * Whether to focus the input on mount
   */
  autoFocus?: boolean
  /**
   * Whether to highlight the first suggestion as the user types
   * @default false
   */
  autoHighlight?: boolean
  /**
   * The suggestions
   */
  collection?: ListCollection<T>
  /**
   * The initial highlighted suggestion
   */
  defaultHighlightedValue?: string | null
  /**
   * The initial open state. Use when you don't need to control it.
   */
  defaultOpen?: boolean
  /**
   * The initial text of the input. Use when you don't need to control it.
   * @default ""
   */
  defaultValue?: string
  /**
   * Whether the autocomplete is disabled
   */
  disabled?: boolean
  /**
   * Whether the user can dismiss it with Escape, an outside press or focus, or a swipe. A function is asked on each
   * attempt with its `reason` and `target`; return `false` to keep it open, like when there are unsaved changes.
   * @default true
   */
  dismissable?: autocomplete.Props['dismissable']
  /**
   * The id of the form the input belongs to
   */
  form?: string
  /**
   * The controlled highlighted suggestion
   */
  highlightedValue?: string | null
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
   * The ids of the elements. Useful for composition.
   */
  ids?: autocomplete.ElementIds
  /**
   * Whether the autocomplete is invalid
   */
  invalid?: boolean
  /**
   * Whether the suggestions are loading
   */
  loading?: boolean
  /**
   * Whether keyboard navigation loops
   * @default true
   */
  loopFocus?: boolean
  /**
   * How suggestions relate to the text
   * @default "list"
   */
  mode?: autocomplete.Mode
  /**
   * The v-model text of the input
   */
  modelValue?: string
  /**
   * The `name` of the input, so a form submits the text
   */
  name?: string
  /**
   * Function to navigate when a link suggestion is chosen
   */
  navigate?: ((details: autocomplete.NavigateDetails) => void) | null
  /**
   * The controlled open state
   */
  open?: boolean
  /**
   * Whether to open when the text changes
   * @default true
   */
  openOnChange?: boolean | ((details: autocomplete.ValueChangeDetails) => boolean)
  /**
   * Whether to open on click of the input
   * @default false
   */
  openOnClick?: boolean
  /**
   * Whether to open on arrow key press
   * @default true
   */
  openOnKeyPress?: boolean
  /**
   * Number of items Page Up / Page Down moves the highlight by
   * @default 10
   */
  pageSize?: number
  /**
   * The placeholder text of the input
   */
  placeholder?: string
  /**
   * The positioning options of the suggestions
   */
  positioning?: autocomplete.PositioningOptions
  /**
   * Whether the autocomplete is read-only
   */
  readOnly?: boolean
  /**
   * Whether the autocomplete is required
   */
  required?: boolean
  /**
   * Function to scroll to a specific index
   */
  scrollToIndexFn?: (details: autocomplete.ScrollToIndexDetails) => void
  /**
   * Whether choosing a suggestion submits the input's form, as a search box does
   * @default false
   */
  submitOnSelect?: boolean
  /**
   * The localized strings
   */
  translations?: autocomplete.IntlTranslations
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
   * Function called when the highlighted suggestion changes, by pointer, keyboard or code, and when it
   * follows typing, opening or closing (then `reason` is undefined)
   */
  highlightChange: [details: autocomplete.HighlightChangeDetails<T>]
  /**
   * Function called when the suggestions open or close
   */
  openChange: [details: autocomplete.OpenChangeDetails]
  /**
   * Function called when a suggestion is chosen
   */
  select: [details: autocomplete.SelectionDetails]
  /**
   * Function called when the text changes
   */
  valueChange: [details: autocomplete.ValueChangeDetails]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: string]
  /**
   * The callback fired when the highlighted value changes.
   */
  'update:highlightedValue': [value: string | null]
  /**
   * The callback fired when the open state changes.
   */
  'update:open': [value: boolean]
}
