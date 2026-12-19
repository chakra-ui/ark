import type { ViewportState } from '@zag-js/popover'
import { mergeProps } from '@zag-js/solid'
import { Show } from 'solid-js'
import { composeRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { usePresenceContext } from '../presence/index.tsx'
import { usePopoverContext } from './use-popover-context.ts'

export interface PopoverViewportState extends ViewportState {}

export interface PopoverViewportBaseProps extends PolymorphicProps<'div', PopoverViewportState> {}
export interface PopoverViewportProps extends HTMLProps<'div'>, PopoverViewportBaseProps {}

export const PopoverViewport = (props: PopoverViewportProps) => {
  const api = usePopoverContext()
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
