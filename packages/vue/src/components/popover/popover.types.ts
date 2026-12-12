import type * as popover from '@zag-js/popover'

export interface RootProps {
  /**
   * The initial open state of the popover when rendered.
   * Use when you don't need to control the open state of the popover.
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
  dismissable?: popover.Dismissable
  /**
   * The element to focus when the popover closes. Set `false` to leave focus where it is, or return `null` to focus
   * the trigger.
   */
  finalFocusEl?: false | (() => import('@zag-js/types').MaybeElement)
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the popover. Useful for composition.
   */
  ids?: popover.ElementIds
  /**
   * The element to focus when the popover opens. Set or return `false` to leave focus where it is, or return `null`
   * to focus the first tabbable element in the content. The content is focused instead in a fully modal popover.
   */
  initialFocusEl?: false | (() => HTMLElement | null | false) | null
  /**
   * How the popover blocks the rest of the page while open:
   * - `true`: traps focus, locks scroll, blocks outside pointers and hides the page from screen readers
   * - `"trap-focus"`: traps focus, but the page stays usable
   * - `false`: none of these
   * @default false
   */
  modal?: popover.ModalMode
  /**
   * The controlled open state of the popover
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
   * The user provided options used to position the popover content
   */
  positioning?: popover.PositioningOptions
  /**
   * Specifies the localized strings that identifies the accessibility elements and their states
   */
  translations?: popover.IntlTranslations
  /**
   * The controlled trigger value
   */
  triggerValue?: string | null
}

export type RootEmits = {
  /**
   * Function invoked when the popover opens or closes
   */
  openChange: [details: popover.OpenChangeDetails]
  /**
   * Function called when the trigger value changes.
   */
  triggerValueChange: [details: popover.TriggerValueChangeDetails]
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
   * The callback fired when the trigger value changes.
   */
  'update:triggerValue': [triggerValue: string | null]
}
