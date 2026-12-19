'use client'

import { mergeProps } from '@zag-js/react'
import type { ContentProps, ContentState } from '@zag-js/menu'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { useComposedRefs } from '../../utils/compose-refs.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceGate } from '../presence/presence-gate.tsx'
import { type UsePresenceReturn, usePresence, usePresenceContext } from '../presence/index.ts'
import { MenuContentValueProvider } from './use-menu-content-value-context.ts'
import { useMenuContext } from './use-menu-context.ts'

export interface MenuContentState extends ContentState {}

export interface MenuContentBaseProps extends ContentProps, PolymorphicProps<MenuContentState> {}
export interface MenuContentProps extends Assign<HTMLProps<'div'>, MenuContentBaseProps> {}

const splitContentProps = createSplitProps<ContentProps>()

export const MenuContent = forwardRef<HTMLDivElement, MenuContentProps>((props, ref) => {
  const presence = usePresenceContext()
  if (props.value === undefined) return <MenuContentElement {...props} presence={presence} ref={ref} />
  return <MenuValueContent {...props} ref={ref} />
})

MenuContent.displayName = 'MenuContent'

const MenuValueContent = forwardRef<HTMLDivElement, MenuContentProps>((props, ref) => {
  const menu = useMenuContext()
  const rootPresence = usePresenceContext()
  const presence = usePresence({
    present: menu.getContentState({ value: props.value }).open,
    hideMode: rootPresence.hideMode,
  })

  return <MenuContentElement {...props} presence={presence} ref={ref} />
})

interface MenuContentElementProps extends MenuContentProps {
  presence: UsePresenceReturn
}

const MenuContentElement = forwardRef<HTMLDivElement, MenuContentElementProps>((props, ref) => {
  const { presence, ...restProps } = props
  const menu = useMenuContext()
  const [contentProps, localProps] = splitContentProps(restProps, ['value'])
  const mergedProps = mergeProps(menu.getContentProps(contentProps), presence.getPresenceProps(), localProps)
  const composedRefs = useComposedRefs(presence.ref, ref)

  return (
    <PresenceGate presence={presence}>
      <MenuContentValueProvider value={contentProps.value}>
        <ark.div {...mergedProps} ref={composedRefs} state={menu.getContentState(contentProps)} />
      </MenuContentValueProvider>
    </PresenceGate>
  )
})
