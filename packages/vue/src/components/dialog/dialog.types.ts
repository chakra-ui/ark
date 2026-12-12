import type * as dialog from '@zag-js/dialog'

export interface RootProps {
  /**
   * Human readable label for the dialog, in event the dialog title is not rendered
   */
  'aria-label'?: string
  /**
   * The initial open state of the dialog when rendered.
   * Use when you don't need to control the open state of the dialog.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * The initial active trigger value when rendered.
   * Use when you don't need to control the active trigger value.
   */
  defaultTriggerValue?: string | null
  /**
   * Whether the user can dismiss the dialog with Escape or an outside press. A function is asked on each attempt with
   * its `reason`; return `false` to keep it open.
   * @default `true`, or Escape only when `modal` is `false` or the role is `alertdialog`
   */
  dismissable?: dialog.Dismissable
  /**
   * The element to focus when the dialog closes. Set `false` to leave focus where it is, or return `null` to focus
   * the trigger.
   */
  finalFocusEl?: false | (() => HTMLElement | null)
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the dialog. Useful for composition.
   */
  ids?: dialog.ElementIds
  /**
   * The element to focus when the dialog opens. Set or return `false` to leave focus where it is, or return `null` to
   * focus the first tabbable element in the content. A modal dialog focuses its content instead.
   */
  initialFocusEl?: false | (() => HTMLElement | null | false) | null
  /**
   * How the dialog blocks the rest of the page while open:
   * - `true`: traps focus, locks scroll, blocks outside pointers and hides the page from screen readers
   * - `"trap-focus"`: traps focus, but the page stays usable
   * - `false`: none of these
   * @default true
   */
  modal?: dialog.ModalMode
  /**
   * The controlled open state of the dialog
   */
  open?: boolean
  /**
   * The id of the popup this one belongs to, or `null` to keep it top-level. Omitted, it's inferred from the trigger
   * that opened it. Set it when a portal hides the owner, like a framework passing the enclosing popup's id.
   */
  parentId?: string | null
  /**
   * Elements that keep pointer events and don't trigger a dismiss.
   */
  persistentElements?: (() => Element | null)[]
  /**
   * The dialog's role
   * @default "dialog"
   */
  role?: 'dialog' | 'alertdialog'
  /**
   * The controlled active trigger value
   */
  triggerValue?: string | null
}

export type RootEmits = {
  /**
   * Function to call when the dialog's open state changes
   */
  openChange: [details: dialog.OpenChangeDetails]
  /**
   * Function to call when the active trigger changes
   */
  triggerValueChange: [details: dialog.TriggerValueChangeDetails]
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
