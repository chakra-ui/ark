import type { TriggerProps, TriggerState } from '@zag-js/popover'
import { mergeProps } from '@zag-js/solid'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { usePresenceContext } from '../presence/index.tsx'
import { usePopoverContext } from './use-popover-context.ts'

export interface PopoverTriggerState extends TriggerState {}

export interface PopoverTriggerBaseProps extends TriggerProps, PolymorphicProps<'button', PopoverTriggerState> {}
export interface PopoverTriggerProps extends Assign<HTMLProps<'button'>, PopoverTriggerBaseProps> {}

export const PopoverTrigger = (props: PopoverTriggerProps) => {
  const [triggerProps, localProps] = createSplitProps<TriggerProps>()(props, ['value', 'disabled'])
  const api = usePopoverContext()
  const presenceApi = usePresenceContext()
  const mergedProps = mergeProps(() => {
    const triggerPropsRaw = api().getTriggerProps(triggerProps)
    return {
      ...triggerPropsRaw,
      'aria-controls': presenceApi().unmounted ? undefined : triggerPropsRaw['aria-controls'],
    }
  }, localProps)
  return <ark.button {...mergedProps} state={api().getTriggerState(triggerProps)} />
}
