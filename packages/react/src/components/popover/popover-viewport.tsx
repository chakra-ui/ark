'use client'

import { mergeProps } from '@zag-js/react'
import type { ViewportState } from '@zag-js/popover'
import { forwardRef } from 'react'
import { useComposedRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceGate } from '../presence/presence-gate.tsx'
import { usePresenceContext } from '../presence/index.ts'
import { usePopoverContext } from './use-popover-context.ts'

export interface PopoverViewportState extends ViewportState {}

export interface PopoverViewportBaseProps extends PolymorphicProps<PopoverViewportState> {}
export interface PopoverViewportProps extends HTMLProps<'div'>, PopoverViewportBaseProps {}

export const PopoverViewport = forwardRef<HTMLDivElement, PopoverViewportProps>((props, ref) => {
  const popover = usePopoverContext()
  const presence = usePresenceContext()
  const mergedProps = mergeProps(popover.getViewportProps(), presence.getPresenceProps(), props)
  const composedRefs = useComposedRefs(presence.ref, ref)

  return (
    <PresenceGate presence={presence}>
      <ark.div {...mergedProps} ref={composedRefs} state={popover.getViewportState()} />
    </PresenceGate>
  )
})

PopoverViewport.displayName = 'PopoverViewport'
