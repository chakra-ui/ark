import type { ContentState } from '@zag-js/autocomplete'
import { mergeProps } from '@zag-js/solid'
import { Show } from 'solid-js'
import { composeRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { usePresenceContext } from '../presence/index.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteContentState extends ContentState {}

export interface AutocompleteContentBaseProps extends PolymorphicProps<'div', AutocompleteContentState> {}
export interface AutocompleteContentProps extends HTMLProps<'div'>, AutocompleteContentBaseProps {}

export const AutocompleteContent = (props: AutocompleteContentProps) => {
  const api = useAutocompleteContext()
  const presenceApi = usePresenceContext()
  const mergedProps = mergeProps(
    () => api().getContentProps(),
    () => presenceApi().presenceProps,
    props,
  )

  return (
    <Show when={!presenceApi().unmounted}>
      <ark.div
        {...mergedProps}
        ref={composeRefs((el) => presenceApi().ref(el), props.ref)}
        state={api().getContentState()}
      />
    </Show>
  )
}
