<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { CollectionItem } from '../collection/index.ts'
  import type { UseAutocompleteContext } from './use-autocomplete-context.ts'

  export interface AutocompleteContextProps<T extends CollectionItem> {
    render: Snippet<[UseAutocompleteContext<T>]>
  }
</script>

<script lang="ts" generics="T extends CollectionItem">
  import { useAutocompleteContext } from './use-autocomplete-context.ts'

  const { render }: AutocompleteContextProps<T> = $props()

  const context = useAutocompleteContext()
</script>

{@render render(context)}
