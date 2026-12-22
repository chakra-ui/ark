<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { SelectAllState } from '@zag-js/combobox'

  export interface ComboboxSelectAllState extends SelectAllState {}
  export interface ComboboxSelectAllBaseProps extends PolymorphicProps<'div', ComboboxSelectAllState>, RefAttribute {}
  export interface ComboboxSelectAllProps extends Assign<HTMLProps<'div'>, ComboboxSelectAllBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '$lib/components/factory'
  import { useComboboxContext } from './use-combobox-context.ts'

  let { ref = $bindable(null), ...props }: ComboboxSelectAllProps = $props()
  const combobox = useComboboxContext()
  const mergedProps = $derived(mergeProps(combobox().getSelectAllProps(), props))
  const selectAllState = $derived(combobox().getSelectAllState())
</script>

<Ark as="div" bind:ref {...mergedProps} state={selectAllState} />
