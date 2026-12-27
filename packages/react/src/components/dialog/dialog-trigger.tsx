'use client'

import { mergeProps } from '@zag-js/react'
import type { TriggerProps, TriggerState } from '@zag-js/dialog'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { usePresenceContext } from '../presence/index.ts'
import { useDialogContext } from './use-dialog-context.ts'

export interface DialogTriggerState extends TriggerState {}

export interface DialogTriggerBaseProps extends TriggerProps, PolymorphicProps<DialogTriggerState> {}
export interface DialogTriggerProps extends Assign<HTMLProps<'button'>, DialogTriggerBaseProps> {}

const splitTriggerProps = createSplitProps<TriggerProps>()

export const DialogTrigger = forwardRef<HTMLButtonElement, DialogTriggerProps>((props, ref) => {
  const [triggerProps, localProps] = splitTriggerProps(props, ['value', 'disabled'])
  const dialog = useDialogContext()
  const presence = usePresenceContext()

  const triggerPropsRaw = dialog.getTriggerProps(triggerProps)
  const mergedProps = mergeProps(
    {
      ...triggerPropsRaw,
      'aria-controls': presence.unmounted ? undefined : triggerPropsRaw['aria-controls'],
    },
    localProps,
  )

  return <ark.button {...mergedProps} ref={ref} state={dialog.getTriggerState(triggerProps)} />
})

DialogTrigger.displayName = 'DialogTrigger'
