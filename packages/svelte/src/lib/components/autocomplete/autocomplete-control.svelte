<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteControlBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface AutocompleteControlProps extends Assign<HTMLProps<'div'>, AutocompleteControlBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteControlProps = $props()

  const autocomplete = useAutocompleteContext()
  const mergedProps = $derived(mergeProps(autocomplete().getControlProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
