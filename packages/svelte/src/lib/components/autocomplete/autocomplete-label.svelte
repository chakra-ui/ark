<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteLabelBaseProps extends PolymorphicProps<'label'>, RefAttribute {}
  export interface AutocompleteLabelProps extends Assign<HTMLProps<'label'>, AutocompleteLabelBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteLabelProps = $props()

  const autocomplete = useAutocompleteContext()
  const mergedProps = $derived(mergeProps(autocomplete().getLabelProps(), props))
</script>

<Ark as="label" bind:ref {...mergedProps} />
