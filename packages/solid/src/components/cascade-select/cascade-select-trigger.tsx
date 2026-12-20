import type { TriggerState } from '@zag-js/cascade-select'
import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useFieldContext } from '../field/index.tsx'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectTriggerState extends TriggerState {}

export interface CascadeSelectTriggerBaseProps extends PolymorphicProps<'button', CascadeSelectTriggerState> {}
export interface CascadeSelectTriggerProps extends HTMLProps<'button'>, CascadeSelectTriggerBaseProps {}

export const CascadeSelectTrigger = (props: CascadeSelectTriggerProps) => {
  const cascadeSelect = useCascadeSelectContext()
  const mergedProps = mergeProps(() => cascadeSelect().getTriggerProps(), props)
  const field = useFieldContext()

  return (
    <ark.button
      aria-describedby={field?.().ariaDescribedby}
      {...mergedProps}
      state={cascadeSelect().getTriggerState()}
    />
  )
}
