import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectControlBaseProps extends PolymorphicProps<'div'> {}
export interface CascadeSelectControlProps extends HTMLProps<'div'>, CascadeSelectControlBaseProps {}

export const CascadeSelectControl = (props: CascadeSelectControlProps) => {
  const cascadeSelect = useCascadeSelectContext()
  const mergedProps = mergeProps(() => cascadeSelect().getControlProps(), props)

  return <ark.div {...mergedProps} />
}
