'use client'

import { mergeProps } from '@zag-js/react'
import type { ContentProps, ContentState } from '@zag-js/tooltip'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { useComposedRefs } from '../../utils/compose-refs.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceGate } from '../presence/presence-gate.tsx'
import { type UsePresenceReturn, usePresence, usePresenceContext } from '../presence/index.ts'
import { useTooltipContext } from './use-tooltip-context.ts'

export interface TooltipContentState extends ContentState {}

export interface TooltipContentBaseProps extends ContentProps, PolymorphicProps<TooltipContentState> {}
export interface TooltipContentProps extends Assign<HTMLProps<'div'>, TooltipContentBaseProps> {}

const splitContentProps = createSplitProps<ContentProps>()

export const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>((props, ref) => {
  const presence = usePresenceContext()
  if (props.value === undefined) return <TooltipContentElement {...props} presence={presence} ref={ref} />
  return <TooltipValueContent {...props} ref={ref} />
})

TooltipContent.displayName = 'TooltipContent'

const TooltipValueContent = forwardRef<HTMLDivElement, TooltipContentProps>((props, ref) => {
  const tooltip = useTooltipContext()
  const rootPresence = usePresenceContext()
  const presence = usePresence({
    present: tooltip.getContentState({ value: props.value }).open,
    hideMode: rootPresence.hideMode,
  })

  return <TooltipContentElement {...props} presence={presence} ref={ref} />
})

interface TooltipContentElementProps extends TooltipContentProps {
  presence: UsePresenceReturn
}

const TooltipContentElement = forwardRef<HTMLDivElement, TooltipContentElementProps>((props, ref) => {
  const { presence, ...restProps } = props
  const tooltip = useTooltipContext()
  const [contentProps, localProps] = splitContentProps(restProps, ['value'])
  const mergedProps = mergeProps(tooltip.getContentProps(contentProps), presence.getPresenceProps(), localProps)
  const composedRefs = useComposedRefs(presence.ref, ref)

  return (
    <PresenceGate presence={presence}>
      <ark.div {...mergedProps} ref={composedRefs} state={tooltip.getContentState(contentProps)} />
    </PresenceGate>
  )
})
