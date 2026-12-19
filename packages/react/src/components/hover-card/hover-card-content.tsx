'use client'

import { mergeProps } from '@zag-js/react'
import type { ContentProps, ContentState } from '@zag-js/hover-card'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { useComposedRefs } from '../../utils/compose-refs.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceGate } from '../presence/presence-gate.tsx'
import { type UsePresenceReturn, usePresence, usePresenceContext } from '../presence/index.ts'
import { useHoverCardContext } from './use-hover-card-context.ts'

export interface HoverCardContentState extends ContentState {}

export interface HoverCardContentBaseProps extends ContentProps, PolymorphicProps<HoverCardContentState> {}
export interface HoverCardContentProps extends Assign<HTMLProps<'div'>, HoverCardContentBaseProps> {}

const splitContentProps = createSplitProps<ContentProps>()

export const HoverCardContent = forwardRef<HTMLDivElement, HoverCardContentProps>((props, ref) => {
  const presence = usePresenceContext()
  if (props.value === undefined) return <HoverCardContentElement {...props} presence={presence} ref={ref} />
  return <HoverCardValueContent {...props} ref={ref} />
})

HoverCardContent.displayName = 'HoverCardContent'

const HoverCardValueContent = forwardRef<HTMLDivElement, HoverCardContentProps>((props, ref) => {
  const hoverCard = useHoverCardContext()
  const rootPresence = usePresenceContext()
  const presence = usePresence({
    present: hoverCard.getContentState({ value: props.value }).open,
    hideMode: rootPresence.hideMode,
  })

  return <HoverCardContentElement {...props} presence={presence} ref={ref} />
})

interface HoverCardContentElementProps extends HoverCardContentProps {
  presence: UsePresenceReturn
}

const HoverCardContentElement = forwardRef<HTMLDivElement, HoverCardContentElementProps>((props, ref) => {
  const { presence, ...restProps } = props
  const hoverCard = useHoverCardContext()
  const [contentProps, localProps] = splitContentProps(restProps, ['value'])
  const mergedProps = mergeProps(hoverCard.getContentProps(contentProps), presence.getPresenceProps(), localProps)
  const composedRefs = useComposedRefs(presence.ref, ref)

  return (
    <PresenceGate presence={presence}>
      <ark.div {...mergedProps} ref={composedRefs} state={hoverCard.getContentState(contentProps)} />
    </PresenceGate>
  )
})
