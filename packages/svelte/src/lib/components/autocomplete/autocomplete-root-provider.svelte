<script lang="ts" module>
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types.js'
  import type { Snippet } from 'svelte'
  import type { CollectionItem } from '../collection/index.js'
  import type { UsePresenceProps } from '../presence/use-presence.svelte.js'
  import type { RootState } from '@zag-js/autocomplete'
  import type { UseAutocompleteReturn } from './use-autocomplete.svelte.js'

  export interface AutocompleteRootProviderState extends RootState {}

  interface RootProviderProps<T extends CollectionItem> {
    value: UseAutocompleteReturn<T>
  }

  export interface AutocompleteRootProviderBaseProps<T extends CollectionItem>
    extends
      RootProviderProps<T>,
      UsePresenceProps,
      PolymorphicProps<'div', AutocompleteRootProviderState>,
      RefAttribute {
    children?: Snippet
  }
  export interface AutocompleteRootProviderProps<T extends CollectionItem> extends Assign<
    HTMLProps<'div'>,
    AutocompleteRootProviderBaseProps<T>
  > {}

  export type AutocompleteRootProviderComponent<P = {}> = <T extends CollectionItem>(
    props: Assign<AutocompleteRootProviderProps<T>, P>,
  ) => Snippet
</script>

<script lang="ts" generics="T extends CollectionItem">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.js'
  import { PresenceProvider, splitPresenceProps, usePresence } from '../presence/index.js'
  import { AutocompleteProvider } from './use-autocomplete-context.js'

  let { ref = $bindable(null), value, children, ...props }: AutocompleteRootProviderProps<T> = $props()

  const [presenceProps, otherProps] = $derived(splitPresenceProps(props))
  const presence = usePresence(() => mergeProps({ present: value().open }, presenceProps))
  const mergedProps = $derived(mergeProps(value().getRootProps(), otherProps))

  AutocompleteProvider(() => value())
  PresenceProvider(presence)
</script>

<Ark as="div" bind:ref {...mergedProps} state={value().getRootState()}>
  {@render children?.()}
</Ark>
