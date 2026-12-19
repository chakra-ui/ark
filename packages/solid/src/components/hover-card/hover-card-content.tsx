import type { ContentProps, ContentState } from '@zag-js/hover-card'
import { mergeProps } from '@zag-js/solid'
import { Show } from 'solid-js'
import { composeRefs } from '../../utils/compose-refs.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { type UsePresenceReturn, usePresence, usePresenceContext } from '../presence/index.tsx'
import { useHoverCardContext } from './use-hover-card-context.ts'

export interface HoverCardContentState extends ContentState {}

export interface HoverCardContentBaseProps extends ContentProps, PolymorphicProps<'div', HoverCardContentState> {}
export interface HoverCardContentProps extends HTMLProps<'div'>, HoverCardContentBaseProps {}

const splitContentProps = createSplitProps<ContentProps>()

export const HoverCardContent = (props: HoverCardContentProps) => {
  const presenceApi = usePresenceContext()
  return (
    <Show when={props.value !== undefined} fallback={<HoverCardContentElement {...props} presence={presenceApi} />}>
      <HoverCardValueContent {...props} />
    </Show>
  )
}

const HoverCardValueContent = (props: HoverCardContentProps) => {
  const api = useHoverCardContext()
  const presenceApi = usePresence(() => ({ present: api().getContentState({ value: props.value }).open }))
  return <HoverCardContentElement {...props} presence={presenceApi} />
}

interface HoverCardContentElementProps extends HoverCardContentProps {
  presence: UsePresenceReturn
}

const HoverCardContentElement = (props: HoverCardContentElementProps) => {
  const api = useHoverCardContext()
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
