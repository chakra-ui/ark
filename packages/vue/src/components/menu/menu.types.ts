import type * as menu from '@zag-js/menu'

export interface RootProps {
  /**
   * The positioning point for the menu. Can be set by the context menu trigger or the button trigger.
   */
  anchorPoint?: menu.Point | null
  /**
   * The accessibility label for the menu
   */
  'aria-label'?: string
  /**
   * Whether a filter input highlights the first item when its query changes.
   * - `true`: highlight it while the query is not empty
   * - `"always"`: highlight it even when the query is empty, and keep a highlight when the pointer leaves
   * @default false
   */
  autoHighlight?: boolean | 'always'
  /**
   * Whether to close the menu when an option is selected
   * @default true
   */
  closeOnSelect?: boolean
  /**
   * The menu's items, in order. Set it when the items are virtualized, so the keyboard
   * and typeahead can reach items that aren't rendered.
   */
  collection?: import('@zag-js/collection').ListCollection<any, never>
  /**
   * The initial highlighted value of the menu item when rendered.
   * Use when you don't need to control the highlighted value of the menu item.
   */
  defaultHighlightedValue?: string | null
  /**
   * The initial open state of the menu when rendered.
   * Use when you don't need to control the open state of the menu.
   */
  defaultOpen?: boolean
  /**
   * The initial trigger value when rendered.
   * Use when you don't need to control the trigger value.
   */
  defaultTriggerValue?: string | null
  /**
   * Whether the user can dismiss it with Escape, an outside press or focus, or a swipe. A function is asked on each
   * attempt with its `reason` and `target`; return `false` to keep it open, like when there are unsaved changes.
   * @default true
   */
  dismissable?: menu.Dismissable
  /**
   * The element to focus when the menu closes. Set `false` to leave focus where it is, or return `null` to focus the
   * trigger, or the element focused before a context menu opened.
   */
  finalFocusEl?: false | (() => HTMLElement | null)
  /**
   * The controlled highlighted value of the menu item.
   */
  highlightedValue?: string | null
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the menu. Useful for composition.
   */
  ids?: menu.ElementIds
  /**
   * The element to focus when the menu opens. Set or return `false` to leave focus where it is, or return `null` to
   * focus the content.
   */
  initialFocusEl?: false | (() => HTMLElement | null | false) | null
  /**
   * Whether to loop the keyboard navigation.
   * @default false
   */
  loopFocus?: boolean
  /**
   * Whether the menu blocks outside pointers and locks scroll while open. Applies to a root menu outside a menubar.
   * @default false
   */
  modal?: boolean
  /**
   * Function to navigate to the selected item if it's an anchor element
   */
  navigate?: ((details: menu.NavigateDetails) => void) | null
  /**
   * The controlled open state of the menu
   */
  open?: boolean
  /**
   * Number of items Page Up / Page Down moves the highlight by
   * @default 10
   */
  pageSize?: number
  /**
   * The id of the popup this one belongs to, or `null` to keep it top-level. Omitted, it's inferred from the trigger
   * that opened it. Set it when a portal hides the owner, like a framework passing the enclosing popup's id.
   */
  parentId?: string | null
  /** Elements that keep pointer events and don't trigger a dismiss. */
  persistentElements?: (() => Element | null)[]
  /**
   * The type of popup the trigger opens.
   * - `"menu"`: the content is the menu and manages keyboard focus across its items.
   * - `"dialog"`: the content is a dialog holding the menu list, for widgets that keep focus such as a filter input.
   * @default "menu"
   */
  popupType?: 'menu' | 'dialog'
  /**
   * The options used to dynamically position the menu
   */
  positioning?: menu.PositioningOptions
  /**
   * Scrolls the item at an index into view, for virtualized items. Used with `collection`.
   */
  scrollToIndexFn?: (details: menu.ScrollToIndexDetails) => void
  /**
   * The controlled trigger value
   */
  triggerValue?: string | null
  /**
   * Whether the pressing printable characters should trigger typeahead navigation
   * @default true
   */
  typeahead?: boolean
}

export type RootEmits = {
  /**
   * Function called when the highlighted menu item changes.
   */
  highlightChange: [details: menu.HighlightChangeDetails]
  /**
   * Function called when the menu opens or closes
   */
  openChange: [details: menu.OpenChangeDetails]
  /**
   * Function called when a menu item is selected.
   */
  select: [details: menu.SelectionDetails]
  /**
   * Function called when the trigger value changes.
   */
  triggerValueChange: [details: menu.TriggerValueChangeDetails]
  /**
   * Function called when the animation ends in the open state
   */
  enterComplete: []
  /**
   * Function called when the animation ends in the closed state
   */
  exitComplete: []
  /**
   * Function called when the menu is opened or closed.
   */
  'update:open': [open: boolean]
  /**
   * Function called when the highlighted menu item changes.
   */
  'update:highlightedValue': [highlightedValue: string | null]
  /**
   * The callback fired when the trigger value changes.
   */
  'update:triggerValue': [triggerValue: string | null]
}
