import type { ViewportState } from '@zag-js/menu'
import { mergeProps } from '@zag-js/solid'
import { Show } from 'solid-js'
import { composeRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { usePresenceContext } from '../presence/index.tsx'
import { useMenuContext } from './use-menu-context.ts'

export interface MenuViewportState extends ViewportState {}

export interface MenuViewportBaseProps extends PolymorphicProps<'div', MenuViewportState> {}
export interface MenuViewportProps extends HTMLProps<'div'>, MenuViewportBaseProps {}

export const MenuViewport = (props: MenuViewportProps) => {
  const api = useMenuContext()
  const presenceApi = usePresenceContext()
  const mergedProps = mergeProps(
    () => api().getViewportProps(),
    () => presenceApi().presenceProps,
    props,
  )

  return (
    <Show when={!presenceApi().unmounted}>
      <ark.div
        {...mergedProps}
        ref={composeRefs((el) => presenceApi().ref(el), props.ref)}
        state={api().getViewportState()}
      />
    </Show>
  )
}
