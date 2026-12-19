import type { Api, Props } from '@zag-js/autocomplete'

import type { CollectionItem, ListCollection } from '../collection/index.js'
import type { ActionMethods, RootElement, StateProperties } from '../../utils/define.js'
import type { CallbackEvents, FunctionProperties } from '../../utils/events.js'
import './root.js'
import './parts.js'
import type {
  AutocompleteLabel,
  AutocompleteControl,
  AutocompleteInput,
  AutocompleteTrigger,
  AutocompleteClearTrigger,
  AutocompletePositioner,
  AutocompleteContent,
  AutocompleteList,
  AutocompleteEmpty,
  AutocompleteStatus,
  AutocompleteSeparator,
  AutocompleteItemGroup,
  AutocompleteItemGroupLabel,
  AutocompleteItem,
  AutocompleteItemText,
} from './parts.js'

type PropTypes = Api extends Api<infer P> ? P : never

export type {
  Api as AutocompleteApi,
  DismissDetails as AutocompleteDismissDetails,
  Dismissable as AutocompleteDismissable,
  Mode as AutocompleteMode,
  OpenChangeReason as AutocompleteOpenChangeReason,
  ValueChangeReason as AutocompleteValueChangeReason,
} from '@zag-js/autocomplete'
export {
  createListCollection,
  type CollectionItem,
  type CollectionOptions,
  type ListCollection,
} from '../collection/index.js'

export interface AutocompleteElement<T extends CollectionItem = CollectionItem>
  extends
    ActionMethods<Api<PropTypes, T>, 'clearValue' | 'selectValue'>,
    RootElement<Api<PropTypes, T>, Props<T>>,
    FunctionProperties<Props<T>>,
    Pick<Props<T>, 'ids' | 'translations' | 'positioning' | 'openOnChange' | 'dismissable'>,
    StateProperties<Props<T>, 'open' | 'value'> {
  /**
   * The suggestions, e.g. from `createListCollection`. Assign a new collection to update the list.
   */
  collection?: ListCollection<T> | undefined
}

declare global {
  interface HTMLElementTagNameMap {
    'ark-autocomplete': AutocompleteElement
    'ark-autocomplete-label': InstanceType<typeof AutocompleteLabel>
    'ark-autocomplete-control': InstanceType<typeof AutocompleteControl>
    'ark-autocomplete-input': InstanceType<typeof AutocompleteInput>
    'ark-autocomplete-trigger': InstanceType<typeof AutocompleteTrigger>
    'ark-autocomplete-clear-trigger': InstanceType<typeof AutocompleteClearTrigger>
    'ark-autocomplete-positioner': InstanceType<typeof AutocompletePositioner>
    'ark-autocomplete-content': InstanceType<typeof AutocompleteContent>
    'ark-autocomplete-list': InstanceType<typeof AutocompleteList>
    'ark-autocomplete-empty': InstanceType<typeof AutocompleteEmpty>
    'ark-autocomplete-status': InstanceType<typeof AutocompleteStatus>
    'ark-autocomplete-separator': InstanceType<typeof AutocompleteSeparator>
    'ark-autocomplete-item-group': InstanceType<typeof AutocompleteItemGroup>
    'ark-autocomplete-item-group-label': InstanceType<typeof AutocompleteItemGroupLabel>
    'ark-autocomplete-item': InstanceType<typeof AutocompleteItem>
    'ark-autocomplete-item-text': InstanceType<typeof AutocompleteItemText>
  }
}

export type AutocompleteEventMap<T extends CollectionItem = CollectionItem> = CallbackEvents<Props<T>>
