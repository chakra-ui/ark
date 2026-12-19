'use client'

import { mergeProps } from '@zag-js/react'
import type { ContentProps, ContentState } from '@zag-js/popover'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { useComposedRefs } from '../../utils/compose-refs.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceGate } from '../presence/presence-gate.tsx'
import { type UsePresenceReturn, usePresence, usePresenceContext } from '../presence/index.ts'
import { usePopoverContext } from './use-popover-context.ts'

export interface PopoverContentState extends ContentState {}

export interface PopoverContentBaseProps extends ContentProps, PolymorphicProps<PopoverContentState> {}
export interface PopoverContentProps extends Assign<HTMLProps<'div'>, PopoverContentBaseProps> {}

const splitContentProps = createSplitProps<ContentProps>()

export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>((props, ref) => {
  const presence = usePresenceContext()
  if (props.value === undefined) return <PopoverContentElement {...props} presence={presence} ref={ref} />
  return <PopoverValueContent {...props} ref={ref} />
})

PopoverContent.displayName = 'PopoverContent'

const PopoverValueContent = forwardRef<HTMLDivElement, PopoverContentProps>((props, ref) => {
  const popover = usePopoverContext()
  const rootPresence = usePresenceContext()
  const presence = usePresence({
    present: popover.getContentState({ value: props.value }).open,
    hideMode: rootPresence.hideMode,
  })

  return <PopoverContentElement {...props} presence={presence} ref={ref} />
})

interface PopoverContentElementProps extends PopoverContentProps {
  presence: UsePresenceReturn
}

const PopoverContentElement = forwardRef<HTMLDivElement, PopoverContentElementProps>((props, ref) => {
  const { presence, ...restProps } = props
  const popover = usePopoverContext()
  const [contentProps, localProps] = splitContentProps(restProps, ['value'])
  const mergedProps = mergeProps(popover.getContentProps(contentProps), presence.getPresenceProps(), localProps)
  const composedRefs = useComposedRefs(presence.ref, ref)

  return (
    <PresenceGate presence={presence}>
      <ark.div {...mergedProps} ref={composedRefs} state={popover.getContentState(contentProps)} />
    </PresenceGate>
  )
})
