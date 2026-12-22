import type { Api, Props } from '@zag-js/listbox'

import type { CollectionItem, GridCollection, ListCollection } from '../collection/index.js'
import type { ActionMethods, RootElement, StateProperties } from '../../utils/define.js'
import type { CallbackEvents, FunctionProperties } from '../../utils/events.js'
import './root.js'
import './parts.js'
import type {
  ListboxLabel,
  ListboxValueText,
  ListboxInput,
  ListboxContent,
  ListboxEmpty,
  ListboxList,
  ListboxItemGroup,
  ListboxItemGroupLabel,
  ListboxItem,
  ListboxItemText,
  ListboxItemIndicator,
  ListboxSelectAll,
} from './parts.js'

type PropTypes = Api extends Api<infer P> ? P : never

export type { Api as ListboxApi } from '@zag-js/listbox'
export {
  createGridCollection,
  createListCollection,
  type CollectionItem,
  type CollectionOptions,
  type GridCollection,
  type GridCollectionOptions,
  type ListCollection,
} from '../collection/index.js'

export interface ListboxElement<T extends CollectionItem = CollectionItem>
  extends
    ActionMethods<Api<PropTypes, T>, 'clearValue'>,
    RootElement<Api<PropTypes, T>, Props<T>>,
    FunctionProperties<Props<T>>,
    Pick<Props<T>, 'ids'>,
    StateProperties<Props<T>, 'value'> {
  /**
   * The items to choose from, e.g. from `createListCollection`. Assign a new collection to update the list.
   */
  collection?: ListCollection<T> | GridCollection<T> | undefined
}

declare global {
  interface HTMLElementTagNameMap {
    'ark-listbox': ListboxElement
    'ark-listbox-label': InstanceType<typeof ListboxLabel>
    'ark-listbox-value-text': InstanceType<typeof ListboxValueText>
    'ark-listbox-input': InstanceType<typeof ListboxInput>
    'ark-listbox-content': InstanceType<typeof ListboxContent>
    'ark-listbox-empty': InstanceType<typeof ListboxEmpty>
    'ark-listbox-list': InstanceType<typeof ListboxList>
    'ark-listbox-select-all': InstanceType<typeof ListboxSelectAll>
    'ark-listbox-item-group': InstanceType<typeof ListboxItemGroup>
    'ark-listbox-item-group-label': InstanceType<typeof ListboxItemGroupLabel>
    'ark-listbox-item': InstanceType<typeof ListboxItem>
    'ark-listbox-item-text': InstanceType<typeof ListboxItemText>
    'ark-listbox-item-indicator': InstanceType<typeof ListboxItemIndicator>
  }
}

export type ListboxEventMap<T extends CollectionItem = CollectionItem> = CallbackEvents<Props<T>>
