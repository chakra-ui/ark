import type { TriggerProps, TriggerState } from '@zag-js/dialog'
import { mergeProps } from '@zag-js/solid'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { usePresenceContext } from '../presence/index.tsx'
import { useDialogContext } from './use-dialog-context.ts'

export interface DialogTriggerState extends TriggerState {}

export interface DialogTriggerBaseProps extends TriggerProps, PolymorphicProps<'button', DialogTriggerState> {}
export interface DialogTriggerProps extends Assign<HTMLProps<'button'>, DialogTriggerBaseProps> {}

export const DialogTrigger = (props: DialogTriggerProps) => {
  const [triggerProps, localProps] = createSplitProps<TriggerProps>()(props, ['value', 'disabled'])
  const api = useDialogContext()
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
