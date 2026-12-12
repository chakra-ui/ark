import type * as navigationMenu from '@zag-js/navigation-menu'

export interface RootProps {
  /**
   * The delay before the menu closes
   * @default 50
   */
  closeDelay?: number
  /**
   * The default value of the navigation menu.
   * Use when you don't want to control the value of the menu.
   */
  defaultValue?: string
  /**
   * Whether to disable the click trigger
   */
  disableClickTrigger?: boolean
  /**
   * Whether to disable the hover trigger
   */
  disableHoverTrigger?: boolean
  /**
   * Whether to disable the pointer leave close
   */
  disablePointerLeaveClose?: boolean
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the machine.
   */
  ids?: navigationMenu.ElementIds
  /**
   * How long the pointer rests on a trigger before the menu opens
   * @default 50
   */
  openDelay?: number
  /**
   * The orientation of the element.
   * @default "horizontal"
   */
  orientation?: 'horizontal' | 'vertical'
  /**
   * How the shared viewport is placed against the open item's trigger.
   * Defaults to below the trigger in a horizontal menu, and beside it in a vertical menu.
   */
  positioning?: navigationMenu.PositioningOptions
  /**
   * Specifies the localized strings that identifies the accessibility elements and their states
   */
  translations?: navigationMenu.IntlTranslations
  /**
   * The controlled value of the navigation menu
   */
  value?: string
}

export type RootEmits = {
  /**
   * Function called when the value of the menu changes
   */
  valueChange: [details: navigationMenu.ValueChangeDetails]
  /**
   * The callback fired when the model value changes.
   */
  'update:value': [value: string]
}
