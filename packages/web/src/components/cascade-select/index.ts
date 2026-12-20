import type { Api, Props } from '@zag-js/cascade-select'

import type { TreeCollection, TreeNode } from '../collection/index.js'
import type { ActionMethods, RootElement, StateProperties } from '../../utils/define.js'
import type { CallbackEvents, FunctionProperties } from '../../utils/events.js'
import './root.js'
import './parts.js'
import type {
  CascadeSelectLabel,
  CascadeSelectControl,
  CascadeSelectTrigger,
  CascadeSelectValueText,
  CascadeSelectIndicator,
  CascadeSelectClearTrigger,
  CascadeSelectPositioner,
  CascadeSelectContent,
  CascadeSelectList,
  CascadeSelectItem,
  CascadeSelectItemText,
  CascadeSelectItemIndicator,
} from './parts.js'

type PropTypes = Api extends Api<infer P> ? P : never

export type {
  Api as CascadeSelectApi,
  HighlightChangeDetails as CascadeSelectHighlightChangeDetails,
  HighlightChangeReason as CascadeSelectHighlightChangeReason,
  OpenChangeDetails as CascadeSelectOpenChangeDetails,
  OpenChangeReason as CascadeSelectOpenChangeReason,
  ValueChangeDetails as CascadeSelectValueChangeDetails,
  ValueChangeReason as CascadeSelectValueChangeReason,
} from '@zag-js/cascade-select'
export { createTreeCollection, type TreeCollection, type TreeNode } from '../collection/index.js'

export interface CascadeSelectElement<T extends TreeNode = TreeNode>
  extends
    ActionMethods<Api<PropTypes, T>, 'clearValue'>,
    RootElement<Api<PropTypes, T>, Props<T>>,
    FunctionProperties<Props<T>>,
    Pick<Props<T>, 'ids' | 'positioning' | 'dismissable' | 'initialFocusEl' | 'finalFocusEl'>,
    StateProperties<Props<T>, 'open' | 'value'> {
  /**
   * The tree of options, e.g. from `createTreeCollection`. Assign a new collection to update the panels.
   */
  collection?: TreeCollection<T> | undefined
}

declare global {
  interface HTMLElementTagNameMap {
    'ark-cascade-select': CascadeSelectElement
    'ark-cascade-select-label': InstanceType<typeof CascadeSelectLabel>
    'ark-cascade-select-control': InstanceType<typeof CascadeSelectControl>
    'ark-cascade-select-trigger': InstanceType<typeof CascadeSelectTrigger>
    'ark-cascade-select-value-text': InstanceType<typeof CascadeSelectValueText>
    'ark-cascade-select-indicator': InstanceType<typeof CascadeSelectIndicator>
    'ark-cascade-select-clear-trigger': InstanceType<typeof CascadeSelectClearTrigger>
    'ark-cascade-select-positioner': InstanceType<typeof CascadeSelectPositioner>
    'ark-cascade-select-content': InstanceType<typeof CascadeSelectContent>
    'ark-cascade-select-list': InstanceType<typeof CascadeSelectList>
    'ark-cascade-select-item': InstanceType<typeof CascadeSelectItem>
    'ark-cascade-select-item-text': InstanceType<typeof CascadeSelectItemText>
    'ark-cascade-select-item-indicator': InstanceType<typeof CascadeSelectItemIndicator>
  }
}

export type CascadeSelectEventMap<T extends TreeNode = TreeNode> = CallbackEvents<Props<T>>
