import type { Api, Props } from '@zag-js/combobox'

import type { CollectionItem, ListCollection } from '../collection/index.js'
import type { ActionMethods, RootElement, StateProperties } from '../../utils/define.js'
import type { CallbackEvents, FunctionProperties } from '../../utils/events.js'
import './root.js'
import './parts.js'
import type {
  ComboboxLabel,
  ComboboxControl,
  ComboboxInput,
  ComboboxHiddenInput,
  ComboboxTrigger,
  ComboboxClearTrigger,
  ComboboxPositioner,
  ComboboxContent,
  ComboboxList,
  ComboboxEmpty,
  ComboboxItemGroup,
  ComboboxItemGroupLabel,
  ComboboxItem,
  ComboboxItemText,
  ComboboxItemIndicator,
  ComboboxChipGroup,
  ComboboxChip,
  ComboboxChipRemoveTrigger,
  ComboboxSelectAll,
} from './parts.js'

type PropTypes = Api extends Api<infer P> ? P : never

export type {
  Api as ComboboxApi,
  DismissDetails as ComboboxDismissDetails,
  Dismissable as ComboboxDismissable,
  ChipState as ComboboxChipState,
  OpenChangeReason as ComboboxOpenChangeReason,
} from '@zag-js/combobox'
export {
  createListCollection,
  type CollectionItem,
  type CollectionOptions,
  type ListCollection,
} from '../collection/index.js'

export interface ComboboxElement<T extends CollectionItem = CollectionItem>
  extends
    ActionMethods<Api<PropTypes, T>, 'clearValue' | 'syncSelectedItems'>,
    RootElement<Api<PropTypes, T>, Props<T>>,
    FunctionProperties<Props<T>>,
    Pick<Props<T>, 'ids' | 'translations' | 'positioning' | 'openOnChange' | 'dismissable'>,
    StateProperties<Props<T>, 'open' | 'value' | 'inputValue'> {
  /**
   * The items to choose from, e.g. from `createListCollection`. Assign a new collection to update the list.
   */
  collection?: ListCollection<T> | undefined
  /**
   * Re-derives the selected items from the current `collection` and refills the input with their text.
   * Call it once the items behind a preset `value` have loaded. Assigning `collection` doesn't do this on its own,
   * so typing a search that replaces the collection never overwrites the input.
   */
  syncSelectedItems(): void
}

declare global {
  interface HTMLElementTagNameMap {
    'ark-combobox': ComboboxElement
    'ark-combobox-label': InstanceType<typeof ComboboxLabel>
    'ark-combobox-control': InstanceType<typeof ComboboxControl>
    'ark-combobox-input': InstanceType<typeof ComboboxInput>
    'ark-combobox-hidden-input': InstanceType<typeof ComboboxHiddenInput>
    'ark-combobox-trigger': InstanceType<typeof ComboboxTrigger>
    'ark-combobox-clear-trigger': InstanceType<typeof ComboboxClearTrigger>
    'ark-combobox-positioner': InstanceType<typeof ComboboxPositioner>
    'ark-combobox-content': InstanceType<typeof ComboboxContent>
    'ark-combobox-list': InstanceType<typeof ComboboxList>
    'ark-combobox-select-all': InstanceType<typeof ComboboxSelectAll>
    'ark-combobox-empty': InstanceType<typeof ComboboxEmpty>
    'ark-combobox-item-group': InstanceType<typeof ComboboxItemGroup>
    'ark-combobox-item-group-label': InstanceType<typeof ComboboxItemGroupLabel>
    'ark-combobox-item': InstanceType<typeof ComboboxItem>
    'ark-combobox-item-text': InstanceType<typeof ComboboxItemText>
    'ark-combobox-item-indicator': InstanceType<typeof ComboboxItemIndicator>
    'ark-combobox-chip-group': InstanceType<typeof ComboboxChipGroup>
    'ark-combobox-chip': InstanceType<typeof ComboboxChip>
    'ark-combobox-chip-remove-trigger': InstanceType<typeof ComboboxChipRemoveTrigger>
  }
}

export type ComboboxEventMap<T extends CollectionItem = CollectionItem> = CallbackEvents<Props<T>>
