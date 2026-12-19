<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteInputBaseProps extends PolymorphicProps<'input'>, RefAttribute {}
  export interface AutocompleteInputProps extends Assign<HTMLProps<'input'>, AutocompleteInputBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useFieldContext } from '../field/index.ts'
  import { useAutocompleteContext } from './use-autocomplete-context.ts'

  let { ref = $bindable(null), ...props }: AutocompleteInputProps = $props()

  const autocomplete = useAutocompleteContext()
  const field = useFieldContext()
  const mergedProps = $derived(mergeProps(autocomplete().getInputProps(), props))
</script>

<Ark as="input" bind:ref aria-describedby={field?.()?.ariaDescribedby} {...mergedProps} />
