<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { ItemGroupProps } from '@zag-js/autocomplete'

  export interface AutocompleteItemGroupBaseProps
    extends Partial<ItemGroupProps>, PolymorphicProps<'div'>, RefAttribute {}
  export interface AutocompleteItemGroupProps extends Assign<HTMLProps<'div'>, AutocompleteItemGroupBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'
  import { AutocompleteItemGroupPropsProvider } from './use-autocomplete-item-group-props-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteItemGroupProps = $props()
  const providedId = $props.id()

  const [itemGroupProps, localProps] = $derived(createSplitProps<Partial<ItemGroupProps>>()(props, ['id']))

  const groupProps = $derived({ ...itemGroupProps, id: itemGroupProps.id ?? providedId })

  const autocomplete = useAutocompleteContext()
  const mergedProps = $derived(mergeProps(autocomplete().getItemGroupProps(groupProps), localProps))

  AutocompleteItemGroupPropsProvider(() => groupProps)
</script>

<Ark as="div" bind:ref {...mergedProps} />
