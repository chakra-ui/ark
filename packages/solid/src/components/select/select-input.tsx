import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useSelectContext } from './use-select-context.ts'

export interface SelectInputBaseProps extends PolymorphicProps<'input'> {}
export interface SelectInputProps extends HTMLProps<'input'>, SelectInputBaseProps {}

export const SelectInput = (props: SelectInputProps) => {
  const select = useSelectContext()
  const mergedProps = mergeProps(() => select().getInputProps(), props)

  return <ark.input {...mergedProps} />
}
