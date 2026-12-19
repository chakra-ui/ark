import type { ItemProps, ItemState } from '@zag-js/autocomplete'
import { mergeProps } from '@zag-js/solid'
import { createMemo } from 'solid-js'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { AutocompleteItemProvider } from './use-autocomplete-item-context.ts'
import { AutocompleteItemPropsProvider } from './use-autocomplete-item-props-context.ts'

export interface AutocompleteItemState extends ItemState {}

export interface AutocompleteItemBaseProps extends ItemProps, PolymorphicProps<'div', AutocompleteItemState> {}
export interface AutocompleteItemProps extends HTMLProps<'div'>, AutocompleteItemBaseProps {}

export const AutocompleteItem = (props: AutocompleteItemProps) => {
  const [itemProps, localProps] = createSplitProps<ItemProps>()(props, ['item', 'persistFocus'])
  const api = useAutocompleteContext()
  const mergedProps = mergeProps(() => api().getItemProps(itemProps), localProps)
  const itemState = createMemo(() => api().getItemState(itemProps))

  return (
    <AutocompleteItemPropsProvider value={itemProps}>
      <AutocompleteItemProvider value={itemState}>
        <ark.div {...mergedProps} state={api().getItemState(itemProps)} />
      </AutocompleteItemProvider>
    </AutocompleteItemPropsProvider>
  )
}
