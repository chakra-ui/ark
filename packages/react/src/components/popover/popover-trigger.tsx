'use client'

import { mergeProps } from '@zag-js/react'
import type { TriggerProps, TriggerState } from '@zag-js/popover'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { usePresenceContext } from '../presence/index.ts'
import { usePopoverContext } from './use-popover-context.ts'

export interface PopoverTriggerState extends TriggerState {}

export interface PopoverTriggerBaseProps extends TriggerProps, PolymorphicProps<PopoverTriggerState> {}
export interface PopoverTriggerProps extends Assign<HTMLProps<'button'>, PopoverTriggerBaseProps> {}

const splitTriggerProps = createSplitProps<TriggerProps>()

export const PopoverTrigger = forwardRef<HTMLButtonElement, PopoverTriggerProps>((props, ref) => {
  const [triggerProps, localProps] = splitTriggerProps(props, ['value', 'disabled'])
  const popover = usePopoverContext()
  const presence = usePresenceContext()
  const triggerPropsRaw = popover.getTriggerProps(triggerProps)
  const mergedProps = mergeProps(
    {
      ...triggerPropsRaw,
      'aria-controls': presence.unmounted ? undefined : triggerPropsRaw['aria-controls'],
    },
    localProps,
  )

  return <ark.button {...mergedProps} ref={ref} state={popover.getTriggerState(triggerProps)} />
})

PopoverTrigger.displayName = 'PopoverTrigger'
