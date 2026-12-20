import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useFieldContext } from '../field/index.tsx'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectHiddenInputBaseProps extends PolymorphicProps<'input'> {}
export interface CascadeSelectHiddenInputProps extends HTMLProps<'input'>, CascadeSelectHiddenInputBaseProps {}

export const CascadeSelectHiddenInput = (props: CascadeSelectHiddenInputProps) => {
  const context = useCascadeSelectContext()
  const field = useFieldContext()
  const mergedProps = mergeProps(() => context().getHiddenInputProps(), props)
  return <ark.input aria-describedby={field?.().ariaDescribedby} {...mergedProps} />
}
