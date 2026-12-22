<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { SelectAllState } from '@zag-js/select'

  export interface SelectSelectAllState extends SelectAllState {}
  export interface SelectSelectAllBaseProps extends PolymorphicProps<'div', SelectSelectAllState>, RefAttribute {}
  export interface SelectSelectAllProps extends Assign<HTMLProps<'div'>, SelectSelectAllBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '$lib/components/factory'
  import { useSelectContext } from './use-select-context.ts'

  let { ref = $bindable(null), ...props }: SelectSelectAllProps = $props()
  const select = useSelectContext()
  const mergedProps = $derived(mergeProps(select().getSelectAllProps(), props))
  const selectAllState = $derived(select().getSelectAllState())
</script>

<Ark as="div" bind:ref {...mergedProps} state={selectAllState} />
