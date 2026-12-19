import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteSeparatorBaseProps extends PolymorphicProps<'hr'> {}
export interface AutocompleteSeparatorProps extends HTMLProps<'hr'>, AutocompleteSeparatorBaseProps {}

export const AutocompleteSeparator = (props: AutocompleteSeparatorProps) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(() => autocomplete().getSeparatorProps(), props)

  return <ark.hr {...mergedProps} />
}
