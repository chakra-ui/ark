import { mergeProps } from '@zag-js/solid'
import type { ContentProps, ContentState } from '@zag-js/tooltip'
import { Show } from 'solid-js'
import { composeRefs } from '../../utils/compose-refs.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { type UsePresenceReturn, usePresence, usePresenceContext } from '../presence/index.tsx'
import { useTooltipContext } from './use-tooltip-context.ts'

export interface TooltipContentState extends ContentState {}

export interface TooltipContentBaseProps extends ContentProps, PolymorphicProps<'div', TooltipContentState> {}
export interface TooltipContentProps extends HTMLProps<'div'>, TooltipContentBaseProps {}

const splitContentProps = createSplitProps<ContentProps>()

export const TooltipContent = (props: TooltipContentProps) => {
  const presenceApi = usePresenceContext()
  return (
    <Show when={props.value !== undefined} fallback={<TooltipContentElement {...props} presence={presenceApi} />}>
      <TooltipValueContent {...props} />
    </Show>
  )
}

const TooltipValueContent = (props: TooltipContentProps) => {
  const api = useTooltipContext()
  const presenceApi = usePresence(() => ({ present: api().getContentState({ value: props.value }).open }))
  return <TooltipContentElement {...props} presence={presenceApi} />
}

interface TooltipContentElementProps extends TooltipContentProps {
  presence: UsePresenceReturn
}

const TooltipContentElement = (props: TooltipContentElementProps) => {
  const api = useTooltipContext()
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
      <ark.div
        {...mergedProps}
        ref={composeRefs((el) => presenceApi().ref(el), props.ref)}
        state={api().getContentState(contentProps)}
      />
    </Show>
  )
}
