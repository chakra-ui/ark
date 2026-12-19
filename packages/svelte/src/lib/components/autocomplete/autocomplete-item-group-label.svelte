<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteItemGroupLabelBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface AutocompleteItemGroupLabelProps extends Assign<
    HTMLProps<'div'>,
    AutocompleteItemGroupLabelBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'
  import { useAutocompleteItemGroupPropsContext } from './use-autocomplete-item-group-props-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteItemGroupLabelProps = $props()

  const autocomplete = useAutocompleteContext()
  const groupProps = useAutocompleteItemGroupPropsContext()

  const mergedProps = $derived(mergeProps(autocomplete().getItemGroupLabelProps({ htmlFor: groupProps().id }), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
