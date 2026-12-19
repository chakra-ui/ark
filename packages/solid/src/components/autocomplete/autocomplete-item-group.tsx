import type { ItemGroupProps } from '@zag-js/autocomplete'
import { mergeProps } from '@zag-js/solid'
import { createUniqueId } from 'solid-js'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { AutocompleteItemGroupPropsProvider } from './use-autocomplete-item-group-props-context.ts'

export interface AutocompleteItemGroupBaseProps extends PolymorphicProps<'div'> {}
export interface AutocompleteItemGroupProps extends HTMLProps<'div'>, AutocompleteItemGroupBaseProps {}

export const AutocompleteItemGroup = (props: AutocompleteItemGroupProps) => {
  const [_itemGroupProps, localProps] = createSplitProps<Partial<ItemGroupProps>>()(props, ['id'])
  const autocomplete = useAutocompleteContext()
  const itemGroupProps = mergeProps({ id: createUniqueId() }, _itemGroupProps)
  const mergedProps = mergeProps(() => autocomplete().getItemGroupProps(itemGroupProps), localProps)

  return (
    <AutocompleteItemGroupPropsProvider value={itemGroupProps}>
      <ark.div {...mergedProps} />
    </AutocompleteItemGroupPropsProvider>
  )
}
