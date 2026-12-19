import type { ContentProps, ContentState } from '@zag-js/popover'
import { mergeProps } from '@zag-js/solid'
import { Show } from 'solid-js'
import { composeRefs } from '../../utils/compose-refs.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { type UsePresenceReturn, usePresence, usePresenceContext } from '../presence/index.tsx'
import { usePopoverContext } from './use-popover-context.ts'

export interface PopoverContentState extends ContentState {}

export interface PopoverContentBaseProps extends ContentProps, PolymorphicProps<'div', PopoverContentState> {}
export interface PopoverContentProps extends HTMLProps<'div'>, PopoverContentBaseProps {}

const splitContentProps = createSplitProps<ContentProps>()

export const PopoverContent = (props: PopoverContentProps) => {
  const presenceApi = usePresenceContext()
  return (
    <Show when={props.value !== undefined} fallback={<PopoverContentElement {...props} presence={presenceApi} />}>
      <PopoverValueContent {...props} />
    </Show>
  )
}

const PopoverValueContent = (props: PopoverContentProps) => {
  const api = usePopoverContext()
  const presenceApi = usePresence(() => ({ present: api().getContentState({ value: props.value }).open }))
  return <PopoverContentElement {...props} presence={presenceApi} />
}

interface PopoverContentElementProps extends PopoverContentProps {
  presence: UsePresenceReturn
}

const PopoverContentElement = (props: PopoverContentElementProps) => {
  const api = usePopoverContext()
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
