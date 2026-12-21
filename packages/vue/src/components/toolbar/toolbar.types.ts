import type * as toolbar from '@zag-js/toolbar'

export interface RootProps {
  /**
   * Whether the toolbar and all its items are disabled.
   */
  disabled?: boolean
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the toolbar. Useful for composition.
   */
  ids?: toolbar.ElementIds
  /**
   * Whether focus loops from the last item back to the first, and from the first to the last.
   * @default true
   */
  loopFocus?: boolean
  /**
   * The orientation of the toolbar.
   * @default "horizontal"
   */
  orientation?: toolbar.Orientation
}
