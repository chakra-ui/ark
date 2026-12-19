import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useFieldContext } from '../field/index.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteInputBaseProps extends PolymorphicProps<'input'> {}
export interface AutocompleteInputProps extends HTMLProps<'input'>, AutocompleteInputBaseProps {}

export const AutocompleteInput = (props: AutocompleteInputProps) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(() => autocomplete().getInputProps(), props)
  const field = useFieldContext()

  return <ark.input aria-describedby={field?.().ariaDescribedby} {...mergedProps} />
}
