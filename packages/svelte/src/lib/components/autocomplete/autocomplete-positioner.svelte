<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompletePositionerBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface AutocompletePositionerProps extends Assign<HTMLProps<'div'>, AutocompletePositionerBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'
  import { usePresenceContext } from '../presence/index.ts'

  let { ref = $bindable(null), ...props }: AutocompletePositionerProps = $props()

  const autocomplete = useAutocompleteContext()
  const presence = usePresenceContext()
  const mergedProps = $derived(mergeProps(autocomplete().getPositionerProps(), props))
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} />
{/if}
