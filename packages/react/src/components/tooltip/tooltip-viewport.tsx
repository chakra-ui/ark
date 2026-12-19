'use client'

import { mergeProps } from '@zag-js/react'
import type { ViewportState } from '@zag-js/tooltip'
import { forwardRef } from 'react'
import { useComposedRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceGate } from '../presence/presence-gate.tsx'
import { usePresenceContext } from '../presence/index.ts'
import { useTooltipContext } from './use-tooltip-context.ts'

export interface TooltipViewportState extends ViewportState {}

export interface TooltipViewportBaseProps extends PolymorphicProps<TooltipViewportState> {}
export interface TooltipViewportProps extends HTMLProps<'div'>, TooltipViewportBaseProps {}

export const TooltipViewport = forwardRef<HTMLDivElement, TooltipViewportProps>((props, ref) => {
  const tooltip = useTooltipContext()
  const presence = usePresenceContext()
  const mergedProps = mergeProps(tooltip.getViewportProps(), presence.getPresenceProps(), props)
  const composedRefs = useComposedRefs(presence.ref, ref)

  return (
    <PresenceGate presence={presence}>
      <ark.div {...mergedProps} ref={composedRefs} state={tooltip.getViewportState()} />
    </PresenceGate>
  )
})

TooltipViewport.displayName = 'TooltipViewport'
