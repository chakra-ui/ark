'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { useComposedRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceGate } from '../presence/presence-gate.tsx'
import { usePresenceContext } from '../presence/index.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import type { ContentState } from '@zag-js/cascade-select'

export interface CascadeSelectContentState extends ContentState {}

export interface CascadeSelectContentBaseProps extends PolymorphicProps<CascadeSelectContentState> {}
export interface CascadeSelectContentProps extends HTMLProps<'div'>, CascadeSelectContentBaseProps {}

export const CascadeSelectContent = forwardRef<HTMLDivElement, CascadeSelectContentProps>((props, ref) => {
  const cascadeSelect = useCascadeSelectContext()
  const presence = usePresenceContext()
  const mergedProps = mergeProps(cascadeSelect.getContentProps(), presence.getPresenceProps(), props)
  const composedRefs = useComposedRefs(presence.ref, ref)

  return (
    <PresenceGate presence={presence}>
      <ark.div {...mergedProps} ref={composedRefs} state={cascadeSelect.getContentState()} />
    </PresenceGate>
  )
})

CascadeSelectContent.displayName = 'CascadeSelectContent'
