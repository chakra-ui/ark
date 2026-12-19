<script module lang="ts">
  import type { ItemState } from '@zag-js/autocomplete'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteItemState extends ItemState {}
  export interface AutocompleteItemBaseProps extends PolymorphicProps<'div', AutocompleteItemState>, RefAttribute {
    item: unknown
    persistFocus?: boolean
  }
  export interface AutocompleteItemProps extends Assign<HTMLProps<'div'>, AutocompleteItemBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'
  import { AutocompleteItemProvider } from './use-autocomplete-item-context.ts'
  import { AutocompleteItemPropsProvider } from './use-autocomplete-item-props-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteItemProps = $props()

  const [itemProps, localProps] = $derived(
    createSplitProps<{ item: any; persistFocus?: boolean }>()(props, ['item', 'persistFocus']),
  )

  const autocomplete = useAutocompleteContext()
  const itemState = $derived(autocomplete().getItemState(itemProps))
  const mergedProps = $derived(mergeProps(autocomplete().getItemProps(itemProps), localProps))

  AutocompleteItemProvider(() => itemState)
  AutocompleteItemPropsProvider(() => itemProps)
</script>

<Ark as="div" bind:ref {...mergedProps} state={itemState} />
