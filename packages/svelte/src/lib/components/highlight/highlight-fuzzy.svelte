<script lang="ts">
  import { createSplitProps } from '$lib/utils/create-split-props'
  import type { HTMLProps, Assign } from '$lib/types'
  import { useHighlightFuzzy, type UseHighlightFuzzyProps } from './use-highlight-fuzzy.svelte.ts'

  export interface HighlightFuzzyBaseProps extends UseHighlightFuzzyProps {}
  export interface HighlightFuzzyProps extends Assign<HTMLProps<'mark'>, HighlightFuzzyBaseProps> {}

  const props: HighlightFuzzyProps = $props()

  const [highlightProps, localProps] = $derived(createSplitProps<HighlightFuzzyBaseProps>()(props, ['query', 'text']))

  if (typeof props.text !== 'string') {
    throw new Error('[ark-ui/highlight] text must be a string')
  }

  const chunks = useHighlightFuzzy(() => highlightProps)
</script>

{#each chunks() as { text, match }, i}
  {#if match}
    <mark {...localProps}>{text}</mark>
  {:else}
    {text}
  {/if}
{/each}
