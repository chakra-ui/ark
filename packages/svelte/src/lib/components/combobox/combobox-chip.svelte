<script module lang="ts">
  import type { ChipState } from '@zag-js/combobox'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface ComboboxChipState extends ChipState {}
  export interface ComboboxChipBaseProps extends PolymorphicProps<'div', ComboboxChipState>, RefAttribute {
    item: unknown
  }
  export interface ComboboxChipProps extends Assign<HTMLProps<'div'>, ComboboxChipBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { Ark } from '../factory/index.ts'
  import { ComboboxChipPropsProvider } from './use-combobox-chip-props-context.ts'
  import { useComboboxContext } from './use-combobox-context.ts'

  let { ref = $bindable(null), ...props }: ComboboxChipProps = $props()

  const [chipProps, localProps] = $derived(createSplitProps<{ item: any }>()(props, ['item']))

  const combobox = useComboboxContext()
  const chipState = $derived(combobox().getChipState(chipProps))
  const mergedProps = $derived(mergeProps(combobox().getChipProps(chipProps), localProps))

  ComboboxChipPropsProvider(() => chipProps)
</script>

<Ark as="div" bind:ref {...mergedProps} state={chipState} />
