import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { useAutocompleteItemGroupPropsContext } from './use-autocomplete-item-group-props-context.ts'

export interface AutocompleteItemGroupLabelBaseProps extends PolymorphicProps<'div'> {}
export interface AutocompleteItemGroupLabelProps extends HTMLProps<'div'>, AutocompleteItemGroupLabelBaseProps {}

export const AutocompleteItemGroupLabel = (props: AutocompleteItemGroupLabelProps) => {
  const autocomplete = useAutocompleteContext()
  const itemGroupProps = useAutocompleteItemGroupPropsContext()
  const mergedProps = mergeProps(() => autocomplete().getItemGroupLabelProps({ htmlFor: itemGroupProps.id }), props)

  return <ark.div {...mergedProps} />
}
