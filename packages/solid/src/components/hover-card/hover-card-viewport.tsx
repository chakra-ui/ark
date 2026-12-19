import type { ViewportState } from '@zag-js/hover-card'
import { mergeProps } from '@zag-js/solid'
import { Show } from 'solid-js'
import { composeRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { usePresenceContext } from '../presence/index.tsx'
import { useHoverCardContext } from './use-hover-card-context.ts'

export interface HoverCardViewportState extends ViewportState {}

export interface HoverCardViewportBaseProps extends PolymorphicProps<'div', HoverCardViewportState> {}
export interface HoverCardViewportProps extends HTMLProps<'div'>, HoverCardViewportBaseProps {}

export const HoverCardViewport = (props: HoverCardViewportProps) => {
  const api = useHoverCardContext()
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
