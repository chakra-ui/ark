import type { ContentProps, ContentState } from '@zag-js/menu'
import { mergeProps } from '@zag-js/solid'
import { Show } from 'solid-js'
import { composeRefs } from '../../utils/compose-refs.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { type UsePresenceReturn, usePresence, usePresenceContext } from '../presence/index.tsx'
import { MenuContentValueProvider } from './use-menu-content-value-context.ts'
import { useMenuContext } from './use-menu-context.ts'

export interface MenuContentState extends ContentState {}

export interface MenuContentBaseProps extends ContentProps, PolymorphicProps<'div', MenuContentState> {}
export interface MenuContentProps extends HTMLProps<'div'>, MenuContentBaseProps {}

const splitContentProps = createSplitProps<ContentProps>()

export const MenuContent = (props: MenuContentProps) => {
  const presenceApi = usePresenceContext()
  return (
    <Show when={props.value !== undefined} fallback={<MenuContentElement {...props} presence={presenceApi} />}>
      <MenuValueContent {...props} />
    </Show>
  )
}

const MenuValueContent = (props: MenuContentProps) => {
  const api = useMenuContext()
  const presenceApi = usePresence(() => ({ present: api().getContentState({ value: props.value }).open }))
  return <MenuContentElement {...props} presence={presenceApi} />
}

interface MenuContentElementProps extends MenuContentProps {
  presence: UsePresenceReturn
}

const MenuContentElement = (props: MenuContentElementProps) => {
  const api = useMenuContext()
  const [contentProps, restProps] = splitContentProps(props, ['value'])
  const [presenceProp, localProps] = createSplitProps<{ presence: UsePresenceReturn }>()(restProps, ['presence'])
  const presenceApi = () => presenceProp.presence()
  const mergedProps = mergeProps(
    () => api().getContentProps(contentProps),
    () => presenceApi().presenceProps,
    localProps,
  )

  return (
    <Show when={!presenceApi().unmounted}>
      <MenuContentValueProvider value={() => contentProps.value}>
        <ark.div
          {...mergedProps}
          ref={composeRefs((el) => presenceApi().ref(el), props.ref)}
          state={api().getContentState(contentProps)}
        />
      </MenuContentValueProvider>
    </Show>
  )
}
