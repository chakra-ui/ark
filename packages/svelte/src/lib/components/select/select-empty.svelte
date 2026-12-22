<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface SelectEmptyBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface SelectEmptyProps extends Assign<HTMLProps<'div'>, SelectEmptyBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '$lib/components/factory'
  import { useSelectContext } from './use-select-context.ts'

  let { ref = $bindable(null), children, ...props }: SelectEmptyProps = $props()
  const select = useSelectContext()
  const mergedProps = $derived(mergeProps(select().getEmptyProps(), props))
  const isEmpty = $derived(select().collection.size === 0)
</script>

<!-- stays mounted so the live region is already known to screen readers when the
     message appears; only the children are conditional -->
<Ark as="div" bind:ref {...mergedProps}>
  {#if isEmpty}{@render children?.()}{/if}
</Ark>
