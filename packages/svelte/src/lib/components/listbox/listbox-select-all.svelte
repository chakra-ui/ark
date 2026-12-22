<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { SelectAllState } from '@zag-js/listbox'

  export interface ListboxSelectAllState extends SelectAllState {}
  export interface ListboxSelectAllBaseProps extends PolymorphicProps<'div', ListboxSelectAllState>, RefAttribute {}
  export interface ListboxSelectAllProps extends Assign<HTMLProps<'div'>, ListboxSelectAllBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '$lib/components/factory'
  import { useListboxContext } from './use-listbox-context.ts'

  let { ref = $bindable(null), ...props }: ListboxSelectAllProps = $props()
  const listbox = useListboxContext()
  const mergedProps = $derived(mergeProps(listbox().getSelectAllProps(), props))
  const selectAllState = $derived(listbox().getSelectAllState())
</script>

<Ark as="div" bind:ref {...mergedProps} state={selectAllState} />
