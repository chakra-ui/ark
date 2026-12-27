import type * as toggle from '@zag-js/toggle'

export interface RootProps {
  /**
   * The default pressed state of the toggle.
   */
  defaultPressed?: boolean | 'mixed'
  /**
   * Whether the toggle is disabled.
   */
  disabled?: boolean
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The pressed state of the toggle.
   */
  pressed?: boolean | 'mixed'
}

export type RootEmits = {
  /**
   * Event handler called when the pressed state of the toggle changes.
   */
  pressedChange: [details: toggle.PressedChangeDetails]
  /**
   * The callback fired when the pressed state changes.
   */
  'update:pressed': [pressed: boolean]
}
