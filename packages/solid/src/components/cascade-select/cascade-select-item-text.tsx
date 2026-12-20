import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import { useCascadeSelectItemPropsContext } from './use-cascade-select-item-props-context.ts'

export interface CascadeSelectItemTextBaseProps extends PolymorphicProps<'span'> {}
export interface CascadeSelectItemTextProps extends HTMLProps<'span'>, CascadeSelectItemTextBaseProps {}

export const CascadeSelectItemText = (props: CascadeSelectItemTextProps) => {
  const cascadeSelect = useCascadeSelectContext()
  const itemProps = useCascadeSelectItemPropsContext()
  const mergedProps = mergeProps(() => cascadeSelect().getItemTextProps(itemProps), props)

  return <ark.span {...mergedProps} />
}
