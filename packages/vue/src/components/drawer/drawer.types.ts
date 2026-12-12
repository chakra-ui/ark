import type * as drawer from '@zag-js/drawer'

export interface RootProps {
  /**
   * The threshold distance for dismissing the drawer.
   * @default 0.5
   */
  closeThreshold?: number
  /**
   * The initial open state of the drawer.
   */
  defaultOpen?: boolean
  defaultSnapPoint?: drawer.SnapPoint | null
  /**
   * The default trigger value (uncontrolled).
   */
  defaultTriggerValue?: string | null
  /**
   * Whether the user can dismiss the drawer with Escape, an outside press or a swipe. A function is asked on each
   * attempt with its `reason`; return `false` to keep it open.
   * @default `true`, or Escape and swipe only when `modal` is `false` or the role is `alertdialog`
   */
  dismissable?: drawer.Dismissable
  /**
   * The element to focus when the drawer closes. Set `false` to leave focus where it is, or return `null` to focus
   * the trigger.
   */
  finalFocusEl?: false | (() => HTMLElement | null)
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the drawer. Useful for composition.
   */
  ids?: drawer.ElementIds
  /**
   * The element to focus when the drawer opens. Set or return `false` to leave focus where it is, or return `null` to
   * focus the first tabbable element in the content. A modal drawer focuses its content instead.
   */
  initialFocusEl?: false | (() => HTMLElement | null | false) | null
  /**
   * How the drawer blocks the rest of the page while open:
   * - `true`: traps focus, locks scroll, blocks outside pointers and hides the page from screen readers
   * - `"trap-focus"`: traps focus, but the page stays usable
   * - `false`: none of these
   * @default true
   */
  modal?: drawer.ModalMode
  /**
   * Whether the drawer is open.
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
   * Whether to prevent dragging on scrollable elements.
   * When enabled, the sheet will not start dragging if the user is interacting with a scrollable element.
   * @default true
   */
  preventDragOnScroll?: boolean
  /**
   * The sheet's role
   * @default "dialog"
   */
  role?: 'dialog' | 'alertdialog'
  /**
   * The currently active snap point.
   */
  snapPoint?: drawer.SnapPoint | null
  /**
   * Where the drawer can rest: a viewport fraction up to 1, pixels above, or a `px`/`rem` string.
   * Capped at the content's size.
   * @default [1]
   */
  snapPoints?: drawer.SnapPoint[]
  /**
   * Whether the drawer should snap to sequential points when swiping.
   * @default false
   */
  snapToSequentialPoints?: boolean
  /**
   * Optional external store for coordinating app-level drawer stack visuals
   * (e.g. indent and background layers).
   */
  stack?: drawer.DrawerStack
  /**
   * The direction in which the drawer can be swiped.
   * @default "down"
   */
  swipeDirection?: drawer.SwipeDirection
  /**
   * The threshold velocity (in pixels/s) for closing the drawer.
   * @default 500
   */
  swipeVelocityThreshold?: number
  /**
   * Localized text
   */
  translations?: drawer.IntlTranslations
  /**
   * The value of the trigger that currently controls the drawer.
   */
  triggerValue?: string | null
}

export type RootEmits = {
  /**
   * Function called when the open state changes.
   */
  openChange: [details: drawer.OpenChangeDetails]
  /**
   * Callback fired when the snap point changes.
   */
  snapPointChange: [details: drawer.SnapPointChangeDetails]
  /**
   * Callback when the active trigger value changes.
   */
  triggerValueChange: [details: drawer.TriggerValueChangeDetails]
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
   * The callback fired when the snap point changes.
   */
  'update:snapPoint': [snapPoint: drawer.SnapPoint | null]
  /**
   * The callback fired when the trigger value changes.
   */
  'update:triggerValue': [triggerValue: string | null]
}
