import { mergeProps } from '@zag-js/solid'
import { Show } from 'solid-js'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { usePresenceContext } from '../presence/index.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompletePositionerBaseProps extends PolymorphicProps<'div'> {}
export interface AutocompletePositionerProps extends HTMLProps<'div'>, AutocompletePositionerBaseProps {}

export const AutocompletePositioner = (props: AutocompletePositionerProps) => {
  const api = useAutocompleteContext()
  const presenceApi = usePresenceContext()
  const mergedProps = mergeProps(() => api().getPositionerProps(), props)

  return (
    <Show when={!presenceApi().unmounted}>
      <ark.div {...mergedProps} />
    </Show>
  )
}
