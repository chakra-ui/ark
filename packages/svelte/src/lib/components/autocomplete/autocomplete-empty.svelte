<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteEmptyBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface AutocompleteEmptyProps extends Assign<HTMLProps<'div'>, AutocompleteEmptyBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteEmptyProps = $props()

  const autocomplete = useAutocompleteContext()
  const mergedProps = $derived(mergeProps(autocomplete().getEmptyProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
