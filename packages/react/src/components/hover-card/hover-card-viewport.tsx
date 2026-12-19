'use client'

import { mergeProps } from '@zag-js/react'
import type { ViewportState } from '@zag-js/hover-card'
import { forwardRef } from 'react'
import { useComposedRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceGate } from '../presence/presence-gate.tsx'
import { usePresenceContext } from '../presence/index.ts'
import { useHoverCardContext } from './use-hover-card-context.ts'

export interface HoverCardViewportState extends ViewportState {}

export interface HoverCardViewportBaseProps extends PolymorphicProps<HoverCardViewportState> {}
export interface HoverCardViewportProps extends HTMLProps<'div'>, HoverCardViewportBaseProps {}

export const HoverCardViewport = forwardRef<HTMLDivElement, HoverCardViewportProps>((props, ref) => {
  const hoverCard = useHoverCardContext()
  const presence = usePresenceContext()
  const mergedProps = mergeProps(hoverCard.getViewportProps(), presence.getPresenceProps(), props)
  const composedRefs = useComposedRefs(presence.ref, ref)

  return (
    <PresenceGate presence={presence}>
      <ark.div {...mergedProps} ref={composedRefs} state={hoverCard.getViewportState()} />
    </PresenceGate>
  )
})

HoverCardViewport.displayName = 'HoverCardViewport'
