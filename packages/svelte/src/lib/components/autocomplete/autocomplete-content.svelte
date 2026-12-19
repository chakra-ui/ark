<script module lang="ts">
  import type { ContentState } from '@zag-js/autocomplete'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteContentState extends ContentState {}
  export interface AutocompleteContentBaseProps
    extends PolymorphicProps<'div', AutocompleteContentState>, RefAttribute {}
  export interface AutocompleteContentProps extends Assign<HTMLProps<'div'>, AutocompleteContentBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'
  import { usePresenceContext } from '../presence/index.ts'

  let { ref = $bindable(null), ...props }: AutocompleteContentProps = $props()

  const autocomplete = useAutocompleteContext()
  const presence = usePresenceContext()
  const mergedProps = $derived(mergeProps(autocomplete().getContentProps(), presence().getPresenceProps(), props))

  function setNode(node: HTMLDivElement) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} state={autocomplete().getContentState()} />
{/if}
