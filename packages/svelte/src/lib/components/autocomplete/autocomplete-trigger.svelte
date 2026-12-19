<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteTriggerBaseProps extends PolymorphicProps<'button'>, RefAttribute {}
  export interface AutocompleteTriggerProps extends Assign<HTMLProps<'button'>, AutocompleteTriggerBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteTriggerProps = $props()

  const autocomplete = useAutocompleteContext()
  const mergedProps = $derived(mergeProps(autocomplete().getTriggerProps(), props))
</script>

<Ark as="button" bind:ref {...mergedProps} />
