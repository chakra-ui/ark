<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteSeparatorBaseProps extends PolymorphicProps<'hr'>, RefAttribute {}
  export interface AutocompleteSeparatorProps extends Assign<HTMLProps<'hr'>, AutocompleteSeparatorBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteSeparatorProps = $props()

  const autocomplete = useAutocompleteContext()
  const mergedProps = $derived(mergeProps(autocomplete().getSeparatorProps(), props))
</script>

<Ark as="hr" bind:ref {...mergedProps} />
