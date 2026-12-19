<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteListBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface AutocompleteListProps extends Assign<HTMLProps<'div'>, AutocompleteListBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteListProps = $props()

  const autocomplete = useAutocompleteContext()
  const mergedProps = $derived(mergeProps(autocomplete().getListProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
