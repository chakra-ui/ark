import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import { useCascadeSelectItemPropsContext } from './use-cascade-select-item-props-context.ts'

export interface CascadeSelectItemIndicatorBaseProps extends PolymorphicProps<'span'> {}
export interface CascadeSelectItemIndicatorProps extends HTMLProps<'span'>, CascadeSelectItemIndicatorBaseProps {}

export const CascadeSelectItemIndicator = (props: CascadeSelectItemIndicatorProps) => {
  const cascadeSelect = useCascadeSelectContext()
  const itemProps = useCascadeSelectItemPropsContext()
  const mergedProps = mergeProps(() => cascadeSelect().getItemIndicatorProps(itemProps), props)

  return <ark.span {...mergedProps} />
}
