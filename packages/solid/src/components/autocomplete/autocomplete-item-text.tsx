import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { useAutocompleteItemPropsContext } from './use-autocomplete-item-props-context.ts'

export interface AutocompleteItemTextBaseProps extends PolymorphicProps<'span'> {}
export interface AutocompleteItemTextProps extends HTMLProps<'span'>, AutocompleteItemTextBaseProps {}

export const AutocompleteItemText = (props: AutocompleteItemTextProps) => {
  const api = useAutocompleteContext()
  const itemProps = useAutocompleteItemPropsContext()
  const mergedProps = mergeProps(() => api().getItemTextProps(itemProps), props)

  return <ark.span {...mergedProps} />
}
