<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface AutocompleteStatusBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface AutocompleteStatusProps extends Assign<HTMLProps<'div'>, AutocompleteStatusBaseProps> {}
</script>

<script lang="ts">
  import { Ark } from '../factory/index.ts'
  import { autocompleteAnatomy } from './autocomplete.anatomy.ts'

  const parts = autocompleteAnatomy.build()

  let { ref = $bindable(null), ...props }: AutocompleteStatusProps = $props()
</script>

<Ark as="div" bind:ref {...parts.status.attrs('')} role="status" aria-live="polite" aria-atomic="true" {...props} />
