<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface SelectInputBaseProps extends PolymorphicProps<'input'>, RefAttribute {}
  export interface SelectInputProps extends Assign<HTMLProps<'input'>, SelectInputBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '$lib/components/factory'
  import { useSelectContext } from './use-select-context.ts'

  let { ref = $bindable(null), ...props }: SelectInputProps = $props()
  const select = useSelectContext()
  const mergedProps = $derived(mergeProps(select().getInputProps(), props))
</script>

<Ark as="input" bind:ref {...mergedProps} />
