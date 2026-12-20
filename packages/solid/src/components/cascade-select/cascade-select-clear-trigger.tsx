import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectClearTriggerBaseProps extends PolymorphicProps<'button'> {}
export interface CascadeSelectClearTriggerProps extends HTMLProps<'button'>, CascadeSelectClearTriggerBaseProps {}

export const CascadeSelectClearTrigger = (props: CascadeSelectClearTriggerProps) => {
  const cascadeSelect = useCascadeSelectContext()
  const mergedProps = mergeProps(() => cascadeSelect().getClearTriggerProps(), props)

  return <ark.button {...mergedProps} />
}
