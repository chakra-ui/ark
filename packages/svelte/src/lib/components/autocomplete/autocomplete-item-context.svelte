<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { UseAutocompleteItemContext } from './use-autocomplete-item-context.ts'

  export interface AutocompleteItemContextProps {
    render: Snippet<[UseAutocompleteItemContext]>
  }
</script>

<script lang="ts">
  import { useAutocompleteItemContext } from './use-autocomplete-item-context.ts'

  const { render }: AutocompleteItemContextProps = $props()

  const context = useAutocompleteItemContext()
</script>

{@render render(context)}
