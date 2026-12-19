import type { CallbackEvents } from '../../utils/events.js'
import './root.js'
import './parts.js'
import type { Api, Props } from '@zag-js/menu'
import type { ListCollection } from '../collection/index.js'
import type { RootElement, StateProperties } from '../../utils/define.js'
import type { FunctionProperties } from '../../utils/events.js'
import type {
  MenuArrow,
  MenuArrowTip,
  MenuCheckboxItem,
  MenuContent,
  MenuContextTrigger,
  MenuEmpty,
  MenuIndicator,
  MenuInput,
  MenuItem,
  MenuItemGroup,
  MenuItemGroupLabel,
  MenuItemIndicator,
  MenuItemText,
  MenuList,
  MenuPositioner,
  MenuRadioItem,
  MenuRadioItemGroup,
  MenuSeparator,
  MenuTrigger,
  MenuTriggerItem,
  MenuViewport,
} from './parts.js'

export type {
  Api as MenuApi,
  DismissDetails as MenuDismissDetails,
  Dismissable as MenuDismissable,
  OpenChangeReason as MenuOpenChangeReason,
} from '@zag-js/menu'
export type { MenuCollectionItem } from './shared.js'
export {
  createListCollection,
  type CollectionItem,
  type CollectionOptions,
  type ListCollection,
} from '../collection/index.js'

export interface MenuElement
  extends
    RootElement<Api, Props>,
    FunctionProperties<Props>,
    Pick<
      Props,
      'ids' | 'positioning' | 'dismissable' | 'persistentElements' | 'initialFocusEl' | 'finalFocusEl' | 'parentId'
    >,
    StateProperties<Props, 'open'> {
  /**
   * Items to render into the list, e.g. from `createListCollection`. Assign a new collection to update the list.
   * Items with `type: 'checkbox'` or `type: 'radio'` render as checkbox or radio items, checked by `checked`.
   */
  collection?: ListCollection | undefined
}

declare global {
  interface HTMLElementTagNameMap {
    'ark-menu': MenuElement
    'ark-menu-trigger': InstanceType<typeof MenuTrigger>
    'ark-menu-trigger-item': InstanceType<typeof MenuTriggerItem>
    'ark-menu-positioner': InstanceType<typeof MenuPositioner>
    'ark-menu-input': InstanceType<typeof MenuInput>
    'ark-menu-empty': InstanceType<typeof MenuEmpty>
    'ark-menu-item-group-label': InstanceType<typeof MenuItemGroupLabel>
    'ark-menu-context-trigger': InstanceType<typeof MenuContextTrigger>
    'ark-menu-indicator': InstanceType<typeof MenuIndicator>
    'ark-menu-content': InstanceType<typeof MenuContent>
    'ark-menu-viewport': InstanceType<typeof MenuViewport>
    'ark-menu-arrow': InstanceType<typeof MenuArrow>
    'ark-menu-arrow-tip': InstanceType<typeof MenuArrowTip>
    'ark-menu-separator': InstanceType<typeof MenuSeparator>
    'ark-menu-item-group': InstanceType<typeof MenuItemGroup>
    'ark-menu-radio-item-group': InstanceType<typeof MenuRadioItemGroup>
    'ark-menu-list': InstanceType<typeof MenuList>
    'ark-menu-item': InstanceType<typeof MenuItem>
    'ark-menu-checkbox-item': InstanceType<typeof MenuCheckboxItem>
    'ark-menu-radio-item': InstanceType<typeof MenuRadioItem>
    'ark-menu-item-text': InstanceType<typeof MenuItemText>
    'ark-menu-item-indicator': InstanceType<typeof MenuItemIndicator>
  }
}

export type MenuEventMap = CallbackEvents<Props>
