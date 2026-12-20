import type { ContentState } from '@zag-js/cascade-select'
import { mergeProps } from '@zag-js/solid'
import { Show } from 'solid-js'
import { composeRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { usePresenceContext } from '../presence/index.tsx'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectContentState extends ContentState {}

export interface CascadeSelectContentBaseProps extends PolymorphicProps<'div', CascadeSelectContentState> {}
export interface CascadeSelectContentProps extends HTMLProps<'div'>, CascadeSelectContentBaseProps {}

export const CascadeSelectContent = (props: CascadeSelectContentProps) => {
  const cascadeSelect = useCascadeSelectContext()
  const presenceApi = usePresenceContext()
  const mergedProps = mergeProps(
    () => cascadeSelect().getContentProps(),
    () => presenceApi().presenceProps,
    props,
  )

  return (
    <Show when={!presenceApi().unmounted}>
      <ark.div
        {...mergedProps}
        ref={composeRefs((el) => presenceApi().ref(el), props.ref)}
        state={cascadeSelect().getContentState()}
      />
    </Show>
  )
}
