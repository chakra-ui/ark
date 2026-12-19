import { mergeProps } from '@zag-js/solid'
import type { ViewportState } from '@zag-js/tooltip'
import { Show } from 'solid-js'
import { composeRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { usePresenceContext } from '../presence/index.tsx'
import { useTooltipContext } from './use-tooltip-context.ts'

export interface TooltipViewportState extends ViewportState {}

export interface TooltipViewportBaseProps extends PolymorphicProps<'div', TooltipViewportState> {}
export interface TooltipViewportProps extends HTMLProps<'div'>, TooltipViewportBaseProps {}

export const TooltipViewport = (props: TooltipViewportProps) => {
  const api = useTooltipContext()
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
