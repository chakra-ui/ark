import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectLabelBaseProps extends PolymorphicProps<'label'> {}
export interface CascadeSelectLabelProps extends HTMLProps<'label'>, CascadeSelectLabelBaseProps {}

export const CascadeSelectLabel = (props: CascadeSelectLabelProps) => {
  const cascadeSelect = useCascadeSelectContext()
  const mergedProps = mergeProps(() => cascadeSelect().getLabelProps(), props)

  return <ark.label {...mergedProps} />
}
