'use client'

import { mergeProps } from '@zag-js/react'
import type { ViewportState } from '@zag-js/menu'
import { forwardRef } from 'react'
import { useComposedRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceGate } from '../presence/presence-gate.tsx'
import { usePresenceContext } from '../presence/index.ts'
import { useMenuContext } from './use-menu-context.ts'

export interface MenuViewportState extends ViewportState {}

export interface MenuViewportBaseProps extends PolymorphicProps<MenuViewportState> {}
export interface MenuViewportProps extends HTMLProps<'div'>, MenuViewportBaseProps {}

export const MenuViewport = forwardRef<HTMLDivElement, MenuViewportProps>((props, ref) => {
  const menu = useMenuContext()
  const presence = usePresenceContext()
  const mergedProps = mergeProps(menu.getViewportProps(), presence.getPresenceProps(), props)
  const composedRefs = useComposedRefs(presence.ref, ref)

  return (
    <PresenceGate presence={presence}>
      <ark.div {...mergedProps} ref={composedRefs} state={menu.getViewportState()} />
    </PresenceGate>
  )
})

MenuViewport.displayName = 'MenuViewport'
