<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteClearTriggerBaseProps extends PolymorphicProps<'button'>, RefAttribute {}
  export interface AutocompleteClearTriggerProps extends Assign<
    HTMLProps<'button'>,
    AutocompleteClearTriggerBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteClearTriggerProps = $props()

  const autocomplete = useAutocompleteContext()
  const mergedProps = $derived(mergeProps(autocomplete().getClearTriggerProps(), props))
</script>

<Ark as="button" bind:ref {...mergedProps} />
