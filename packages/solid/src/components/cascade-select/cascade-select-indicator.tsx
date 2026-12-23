import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectIndicatorBaseProps extends PolymorphicProps<'span'> {}
export interface CascadeSelectIndicatorProps extends HTMLProps<'span'>, CascadeSelectIndicatorBaseProps {}

export const CascadeSelectIndicator = (props: CascadeSelectIndicatorProps) => {
  const cascadeSelect = useCascadeSelectContext()
  const mergedProps = mergeProps(() => cascadeSelect().getIndicatorProps(), props)

  return <ark.span {...mergedProps} />
}
