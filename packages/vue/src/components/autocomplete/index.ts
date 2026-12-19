export type {
  DismissDetails as AutocompleteDismissDetails,
  Dismissable as AutocompleteDismissable,
  HighlightChangeDetails as AutocompleteHighlightChangeDetails,
  Mode as AutocompleteMode,
  OpenChangeDetails as AutocompleteOpenChangeDetails,
  OpenChangeReason as AutocompleteOpenChangeReason,
  SelectionDetails as AutocompleteSelectionDetails,
  ValueChangeDetails as AutocompleteValueChangeDetails,
} from '@zag-js/autocomplete'
export {
  createListCollection,
  type CollectionItem,
  type ListCollection,
  useListCollection,
  type UseListCollectionProps,
} from '../collection/index.ts'
export {
  default as AutocompleteClearTrigger,
  type AutocompleteClearTriggerBaseProps,
  type AutocompleteClearTriggerProps,
} from './autocomplete-clear-trigger.vue'
export {
  default as AutocompleteContent,
  type AutocompleteContentBaseProps,
  type AutocompleteContentProps,
  type AutocompleteContentState,
} from './autocomplete-content.vue'
export { default as AutocompleteContext, type AutocompleteContextProps } from './autocomplete-context.vue'
export {
  default as AutocompleteControl,
  type AutocompleteControlBaseProps,
  type AutocompleteControlProps,
} from './autocomplete-control.vue'
export {
  default as AutocompleteEmpty,
  type AutocompleteEmptyBaseProps,
  type AutocompleteEmptyProps,
} from './autocomplete-empty.vue'
export {
  default as AutocompleteInput,
  type AutocompleteInputBaseProps,
  type AutocompleteInputProps,
} from './autocomplete-input.vue'
export {
  default as AutocompleteItem,
  type AutocompleteItemBaseProps,
  type AutocompleteItemProps,
  type AutocompleteItemState,
} from './autocomplete-item.vue'
export { default as AutocompleteItemContext, type AutocompleteItemContextProps } from './autocomplete-item-context.vue'
export {
  default as AutocompleteItemGroup,
  type AutocompleteItemGroupBaseProps,
  type AutocompleteItemGroupProps,
} from './autocomplete-item-group.vue'
export {
  default as AutocompleteItemGroupLabel,
  type AutocompleteItemGroupLabelBaseProps,
  type AutocompleteItemGroupLabelProps,
} from './autocomplete-item-group-label.vue'
export {
  default as AutocompleteItemText,
  type AutocompleteItemTextBaseProps,
  type AutocompleteItemTextProps,
} from './autocomplete-item-text.vue'
export {
  default as AutocompleteLabel,
  type AutocompleteLabelBaseProps,
  type AutocompleteLabelProps,
} from './autocomplete-label.vue'
export {
  default as AutocompleteList,
  type AutocompleteListBaseProps,
  type AutocompleteListProps,
} from './autocomplete-list.vue'
export {
  default as AutocompletePositioner,
  type AutocompletePositionerBaseProps,
  type AutocompletePositionerProps,
} from './autocomplete-positioner.vue'
export {
  default as AutocompleteRoot,
  type AutocompleteRootBaseProps,
  type AutocompleteRootComponent,
  type AutocompleteRootComponentProps,
  type AutocompleteRootEmits,
  type AutocompleteRootProps,
  type AutocompleteRootState,
} from './autocomplete-root.vue'
export {
  default as AutocompleteRootProvider,
  type AutocompleteRootProviderBaseProps,
  type AutocompleteRootProviderComponent,
  type AutocompleteRootProviderEmits,
  type AutocompleteRootProviderProps,
  type AutocompleteRootProviderState,
} from './autocomplete-root-provider.vue'
export {
  default as AutocompleteSeparator,
  type AutocompleteSeparatorBaseProps,
  type AutocompleteSeparatorProps,
} from './autocomplete-separator.vue'
export {
  default as AutocompleteStatus,
  type AutocompleteStatusBaseProps,
  type AutocompleteStatusProps,
} from './autocomplete-status.vue'
export {
  default as AutocompleteTrigger,
  type AutocompleteTriggerBaseProps,
  type AutocompleteTriggerProps,
} from './autocomplete-trigger.vue'
export { autocompleteAnatomy } from './autocomplete.anatomy.ts'
export { useAutocomplete, type UseAutocompleteProps, type UseAutocompleteReturn } from './use-autocomplete.ts'
export { useAutocompleteContext, type UseAutocompleteContext } from './use-autocomplete-context.ts'
export { useAutocompleteItemContext, type UseAutocompleteItemContext } from './use-autocomplete-item-context.ts'

export * as Autocomplete from './autocomplete.ts'
