<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface ComboboxChipRemoveTriggerBaseProps extends PolymorphicProps<'button'>, RefAttribute {}
  export interface ComboboxChipRemoveTriggerProps extends Assign<
    HTMLProps<'button'>,
    ComboboxChipRemoveTriggerBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useComboboxChipPropsContext } from './use-combobox-chip-props-context.ts'
  import { useComboboxContext } from './use-combobox-context.ts'

  let { ref = $bindable(null), ...props }: ComboboxChipRemoveTriggerProps = $props()

  const combobox = useComboboxContext()
  const chipProps = useComboboxChipPropsContext()
  const mergedProps = $derived(mergeProps(combobox().getChipRemoveTriggerProps(chipProps()), props))
</script>

<Ark as="button" bind:ref {...mergedProps} />
