<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteItemTextBaseProps extends PolymorphicProps<'span'>, RefAttribute {}
  export interface AutocompleteItemTextProps extends Assign<HTMLProps<'span'>, AutocompleteItemTextBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'
  import { useAutocompleteItemPropsContext } from './use-autocomplete-item-props-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteItemTextProps = $props()

  const autocomplete = useAutocompleteContext()
  const itemProps = useAutocompleteItemPropsContext()
  const mergedProps = $derived(mergeProps(autocomplete().getItemTextProps(itemProps()), props))
</script>

<Ark as="span" bind:ref {...mergedProps} />
