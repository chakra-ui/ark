<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface ComboboxChipGroupBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface ComboboxChipGroupProps extends Assign<HTMLProps<'div'>, ComboboxChipGroupBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useComboboxContext } from './use-combobox-context.ts'

  let { ref = $bindable(null), ...props }: ComboboxChipGroupProps = $props()

  const combobox = useComboboxContext()
  const mergedProps = $derived(mergeProps(combobox().getChipGroupProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
