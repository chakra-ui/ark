<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface ComboboxHiddenInputBaseProps extends PolymorphicProps<'input'>, RefAttribute {}
  export interface ComboboxHiddenInputProps extends Assign<HTMLProps<'input'>, ComboboxHiddenInputBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useComboboxContext } from './use-combobox-context.ts'

  let { ref = $bindable(null), ...props }: ComboboxHiddenInputProps = $props()

  const combobox = useComboboxContext()
  const mergedProps = $derived(mergeProps(combobox().getHiddenInputProps(), props))
  const values = $derived(combobox().multiple ? combobox().value : [])
</script>

<Ark as="input" bind:ref {...mergedProps} />
{#each values as value (value)}
  <Ark as="input" {...mergeProps(combobox().getHiddenInputProps({ value }), props)} />
{/each}
